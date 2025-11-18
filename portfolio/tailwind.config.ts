import type { Config } from 'tailwindcss';
import { fontFamily } from 'tailwindcss/defaultTheme';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/app/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
          light: '#60a5fa',
        },
        surface: {
          DEFAULT: '#0f172a',
          muted: '#1e293b',
        },
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(90deg, rgba(37,99,235,0.08) 1px, transparent 1px), linear-gradient(180deg, rgba(37,99,235,0.08) 1px, transparent 1px)',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', ...fontFamily.sans],
        mono: ['var(--font-geist-mono)', ...fontFamily.mono],
      },
      boxShadow: {
        glow: '0 0 40px rgba(37, 99, 235, 0.35)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
