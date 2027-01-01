import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';
import plugin from 'tailwindcss/plugin';

const config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    screens: {
      xs: '480px',
      ...defaultTheme.screens,
    },
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      maxWidth: {
        content: '1240px',
      },
      borderWidth: {
        1.5: '1.5px',
      },
      fontFamily: {
        sans: ['var(--font-overpass)', 'system-ui', 'sans-serif'],
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        raised: 'hsl(var(--raised))',
        active: 'hsl(var(--active))',
        'chart-bar': 'hsl(var(--chart-bar))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))',
        },
        warning: {
          DEFAULT: 'hsl(var(--warning))',
          foreground: 'hsl(var(--warning-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        grayColored: {
          DEFAULT: 'hsl(var(--colored-gray))',
          foreground: 'hsl(var(--colored-gray-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        card: '1.125rem',
      },
      boxShadow: {
        dialog: '0 30px 80px -30px rgb(0 0 0 / 0.6)',
        running: '0 0 0 4px hsl(var(--accent) / var(--glow-opacity))',
      },
      backgroundColor: {
        // Behind a group of controls (the icon grid)
        'invalid-group': 'hsl(var(--invalid-group))',
      },
      backgroundImage: {
        // A tint over the field's own background colour
        invalid:
          'linear-gradient(hsl(var(--destructive) / var(--invalid-opacity)) 0 0)',
      },
      animation: {
        'hero-drift': 'hero-drift 24s ease-in-out infinite alternate',
        orbit: 'spin 14s linear infinite',
        'orbit-fast': 'spin 6s linear infinite',
        'orbit-reverse': 'spin 9s linear infinite reverse',
        'logo-intro-play': 'logo-intro-play 4.2s ease-in-out 0.6s 1 both',
        'logo-intro-hand': 'logo-intro-hand 4.2s ease-in-out 0.6s 1 both',
        'logo-intro-sweep': 'logo-intro-sweep 4.2s ease-in-out 0.6s 1 both',
        'tracker-start': 'tracker-start 0.3s ease-out',
        'tracker-stop': 'tracker-stop 0.3s ease-out',
        'bar-grow-x': 'bar-grow-x 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
        'bar-grow-y': 'bar-grow-y 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        // Only `from`, so the bar grows to the size set in its style
        'bar-grow-x': { from: { width: '0' } },
        'bar-grow-y': { from: { height: '0' } },
        'tracker-start': {
          from: {
            borderColor: 'hsl(var(--border))',
            boxShadow: '0 0 0 0 transparent',
          },
        },
        'tracker-stop': {
          from: { borderColor: 'hsl(var(--accent))' },
        },
        'hero-drift': {
          from: { transform: 'scale(1.02)' },
          to: { transform: 'scale(1.08) translateY(-1.5%)' },
        },
        'logo-intro-play': {
          '0%, 8%, 92%, 100%': { opacity: '1', transform: 'scale(1)' },
          '16%, 84%': { opacity: '0', transform: 'scale(0.2)' },
        },
        'logo-intro-hand': {
          '0%, 12%, 88%, 100%': { opacity: '0' },
          '20%, 80%': { opacity: '1' },
        },
        'logo-intro-sweep': {
          '0%, 14%': { transform: 'rotate(0deg)' },
          '86%, 100%': { transform: 'rotate(720deg)' },
        },
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    require('@tailwindcss/typography'),
    plugin(({ addVariant }) => {
      addVariant('can-hover', '@media (hover: hover)');
    }),
  ],
} satisfies Config;

export default config;
