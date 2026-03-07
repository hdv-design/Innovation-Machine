import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0B',
        surface: '#141416',
        border: '#2A2A2E',
        muted: '#1C1C1F',
        'text-primary': '#F0F0F2',
        'text-secondary': '#A0A0A8',
        'text-muted': '#5C5C66',
        brand: {
          primary: '#6EE7A0',
          light: 'rgba(110, 231, 160, 0.1)',
          accent: '#34D87A',
        },
        score: {
          low: '#F87171',
          'low-bg': 'rgba(248, 113, 113, 0.15)',
          moderate: '#FBBF24',
          'moderate-bg': 'rgba(251, 191, 36, 0.15)',
          strong: '#34D399',
          'strong-bg': 'rgba(52, 211, 153, 0.15)',
          exceptional: '#818CF8',
          'exceptional-bg': 'rgba(129, 140, 248, 0.15)',
        },
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'Menlo', 'monospace'],
      },
      fontSize: {
        xs: ['11px', { lineHeight: '1.4' }],
        sm: ['13px', { lineHeight: '1.5' }],
        base: ['15px', { lineHeight: '1.6' }],
        lg: ['17px', { lineHeight: '1.5' }],
        xl: ['20px', { lineHeight: '1.4' }],
        '2xl': ['24px', { lineHeight: '1.3' }],
        '3xl': ['30px', { lineHeight: '1.2' }],
        '4xl': ['38px', { lineHeight: '1.1' }],
        '5xl': ['48px', { lineHeight: '1.0' }],
      },
      maxWidth: {
        content: '1200px',
        prose: '720px',
      },
      spacing: {
        section: '64px',
      },
      animation: {
        marquee: 'marquee var(--duration) linear infinite',
        'marquee-vertical': 'marquee-vertical var(--duration) linear infinite',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap)))' },
        },
        'marquee-vertical': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(calc(-100% - var(--gap)))' },
        },
      },
    },
  },
  plugins: [],
}

export default config
