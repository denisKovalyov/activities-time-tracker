// Takes the landing and README screenshots from the demo account
// (npm run db:seed-demo) with headless Chrome, in both themes, into
// public/landing/screens and docs/screenshots.
// Usage: npm run landing:screenshots [-- https://app-url]
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const BASE = process.argv[2] || 'http://localhost:4000';
const LANDING_DIR = 'public/landing/screens';
const README_DIR = 'docs/screenshots';
const CHROME =
  process.env.CHROME ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TIME_ZONE = 'Europe/Kyiv';
const THEMES = ['dark', 'light'];
const DESKTOP = { width: 1440, height: 900, mobile: false };
const PHONE = { width: 390, height: 800, mobile: true };

// The landing draws a browser and a phone around its screenshots. GitHub
// strips CSS from README images, so their frame is drawn into the image, in
// the theme's --border colour.
const FRAME_COLORS = { light: 'hsl(189,18%,86%)', dark: 'hsl(194,36%,22%)' };
const DESKTOP_FRAME = { radius: 36, stroke: 4 };
const PHONE_FRAME = { radius: 40, stroke: 3 };
// The README shows the phones as one image as wide as the desktop one, so
// their outer edges line up with it
const PHONES_GAP = 100;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const frame = async (file, theme, { radius, stroke }) => {
  const { width, height } = await sharp(file).metadata();
  const svg = (shape) =>
    Buffer.from(`<svg width="${width}" height="${height}">${shape}</svg>`);
  const inset = stroke / 2;

  return sharp(file)
    .composite([
      {
        input: svg(
          `<rect width="${width}" height="${height}" rx="${radius}" />`,
        ),
        blend: 'dest-in',
      },
      {
        input: svg(
          `<rect x="${inset}" y="${inset}" width="${width - stroke}"
            height="${height - stroke}" rx="${radius - inset}" fill="none"
            stroke="${FRAME_COLORS[theme]}" stroke-width="${stroke}" />`,
        ),
      },
    ])
    .png()
    .toBuffer();
};

const saveFramedDesktop = async (source, file, theme) => {
  await sharp(await frame(source, theme, DESKTOP_FRAME))
    .png({ compressionLevel: 9 })
    .toFile(file);
  console.log(file);
};

const saveFramedPhones = async (sources, file, theme) => {
  const phones = await Promise.all(
    sources.map((source) => frame(source, theme, PHONE_FRAME)),
  );
  const { width, height } = await sharp(phones[0]).metadata();

  await sharp({
    create: {
      width: phones.length * width + (phones.length - 1) * PHONES_GAP,
      height,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite(
      phones.map((input, index) => ({
        input,
        left: index * (width + PHONES_GAP),
        top: 0,
      })),
    )
    .png({ compressionLevel: 9 })
    .toFile(file);
  console.log(file);
};

// A minimal Chrome DevTools Protocol client
const openChrome = async () => {
  const port = 9300 + Math.floor(Math.random() * 600);
  const profile = mkdtempSync(join(tmpdir(), 'screens-'));
  const chrome = spawn(
    CHROME,
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      '--hide-scrollbars',
      `--user-data-dir=${profile}`,
      'about:blank',
    ],
    { stdio: 'ignore' },
  );

  let socket;
  for (let attempt = 0; attempt < 50 && !socket; attempt += 1) {
    try {
      const targets = await (
        await fetch(`http://127.0.0.1:${port}/json`)
      ).json();
      const page = targets.find(({ type }) => type === 'page');
      if (page) socket = new WebSocket(page.webSocketDebuggerUrl);
    } catch {
      await sleep(200);
    }
  }
  if (!socket) {
    chrome.kill();
    rmSync(profile, { recursive: true, force: true, maxRetries: 10 });
    throw new Error('Chrome did not start');
  }
  await new Promise((resolve) => socket.addEventListener('open', resolve));

  let lastId = 0;
  const pending = new Map();
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    pending.get(message.id)?.(message.result);
    pending.delete(message.id);
  });

  const send = (method, params = {}) =>
    new Promise((resolve) => {
      lastId += 1;
      pending.set(lastId, resolve);
      socket.send(JSON.stringify({ id: lastId, method, params }));
    });
  const evaluate = async (expression) =>
    (await send('Runtime.evaluate', { expression, returnByValue: true })).result
      .value;
  const close = async () => {
    socket.close();
    const exited = new Promise((resolve) => chrome.once('exit', resolve));
    chrome.kill();
    await exited;
    rmSync(profile, { recursive: true, force: true });
  };

  return { send, evaluate, close };
};

const main = async () => {
  const { DEMO_EMAIL, DEMO_PASSWORD } = process.env;
  if (!DEMO_EMAIL || !DEMO_PASSWORD) {
    throw new Error('Set DEMO_EMAIL and DEMO_PASSWORD in .env');
  }
  mkdirSync(LANDING_DIR, { recursive: true });
  mkdirSync(README_DIR, { recursive: true });
  // Phone screens that the README shows only inside the phones image
  const phonesDir = mkdtempSync(join(tmpdir(), 'readme-phones-'));

  const { send, evaluate, close } = await openChrome();
  try {
    const resize = ({ width, height, mobile }) =>
      send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        mobile,
        deviceScaleFactor: 2,
      });
    const open = async (path) => {
      await send('Page.navigate', { url: `${BASE}${path}` });
      await sleep(4000);
    };
    const save = async (file, clip) => {
      // The dev-mode indicator, when taken from the dev server
      await evaluate(
        `document.querySelectorAll('nextjs-portal').forEach((el) => el.remove())`,
      );
      const { data } = await send('Page.captureScreenshot', {
        format: 'png',
        ...(clip && { clip: { ...clip, scale: 1 } }),
      });
      writeFileSync(file, Buffer.from(data, 'base64'));
      console.log(file);
    };
    // The statistics card with this title
    const cardRect = (title) =>
      evaluate(`(() => {
        const heading = [...document.querySelectorAll('section h2')]
          .find((h) => h.textContent.trim() === ${JSON.stringify(title)});
        const { x, y, width, height } = heading.closest('section').getBoundingClientRect();
        return { x, y: y + scrollY, width, height };
      })()`);

    await send('Emulation.setTimezoneOverride', { timezoneId: TIME_ZONE });
    await resize(DESKTOP);
    await open('/sign-in');
    for (const [name, value] of [
      ['email', DEMO_EMAIL],
      ['password', DEMO_PASSWORD],
    ]) {
      await evaluate(`document.querySelector('input[name=${name}]').focus()`);
      await send('Input.insertText', { text: value });
    }
    await evaluate(`document.querySelector('button[type=submit]').click()`);
    let path;
    for (let attempt = 0; attempt < 60 && path !== '/dashboard'; attempt += 1) {
      await sleep(500);
      path = await evaluate('location.pathname');
    }
    if (path !== '/dashboard') {
      throw new Error('Could not sign in as the demo user');
    }

    for (const theme of THEMES) {
      await evaluate(`localStorage.setItem('theme', '${theme}')`);

      const landing = (name) => `${LANDING_DIR}/${name}-${theme}.png`;
      const readme = (name) => `${README_DIR}/${name}-${theme}.png`;
      const phone = (name) => `${phonesDir}/${name}-${theme}.png`;

      await resize(DESKTOP);
      await open('/dashboard');
      await save(landing('dashboard-desktop'));
      await open('/statistics');
      await save(landing('last-7-days'), await cardRect('Last 7 days'));
      await save(landing('today'), await cardRect('Today'));

      await resize(PHONE);
      await open('/statistics');
      await save(phone('statistics-phone'));
      await open('/dashboard');
      await save(landing('dashboard-phone'));
      // Tapping an activity on a phone opens its menu, and Edit there the dialog
      const tap = (selector, text) =>
        evaluate(`[...document.querySelectorAll('${selector}')]
          .find((el) => el.textContent.trim() === '${text}').click()`);
      await tap('main span', 'Deep work');
      await sleep(1000);
      await tap('[role=dialog] button, [role=menuitem]', 'Edit');
      await sleep(1500);
      await save(phone('edit-activity-phone'));

      await saveFramedDesktop(
        landing('dashboard-desktop'),
        readme('dashboard-desktop'),
        theme,
      );
      await saveFramedPhones(
        [
          landing('dashboard-phone'),
          phone('edit-activity-phone'),
          phone('statistics-phone'),
        ],
        readme('phones'),
        theme,
      );
    }
  } finally {
    await close();
    rmSync(phonesDir, { recursive: true, force: true });
  }
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
