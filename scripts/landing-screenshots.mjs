// Takes the landing and README screenshots from the demo account
// (npm run db:seed-demo) with headless Chrome, in both themes, into
// public/landing/screens and docs/screenshots.
// Usage: npm run landing:screenshots [-- https://app-url]
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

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

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

      await resize(DESKTOP);
      await open('/dashboard');
      await save(landing('dashboard-desktop'));
      await open('/statistics');
      await save(landing('last-7-days'), await cardRect('Last 7 days'));
      await save(landing('today'), await cardRect('Today'));

      await resize(PHONE);
      await open('/statistics');
      await save(readme('statistics-phone'));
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
      await save(readme('edit-activity-phone'));
    }
  } finally {
    await close();
  }
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
