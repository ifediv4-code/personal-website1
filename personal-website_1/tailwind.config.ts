import type { Config } from 'tailwindcss';

// Design tokens for the whole site live here. Change colors, fonts and
// radii in one place and every component picks them up automatically.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#FFFFFF', // page background
          soft: '#FAFAF8',
        },
        surface: {
          DEFAULT: '#F7F6F3', // card background
          raised: '#FFFFFF',
          border: '#E8E4DA',
        },
        ink: {
          DEFAULT: '#1A1A1A', // primary text
          muted: '#6B6660', // secondary text
          faint: '#9B958C', // tertiary text / captions
        },
        signal: {
          DEFAULT: '#B8892E', // core accent gold
          light: '#E8C572',
          dim: '#B8892E1a',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'signal-gradient': 'linear-gradient(135deg, #C9A227 0%, #F0D68C 100%)',
        'signal-radial':
          'radial-gradient(circle at 50% 0%, rgba(201,162,39,0.14), transparent 60%)',
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.02'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: '0 0 40px rgba(201,162,39,0.25)',
        'glow-sm': '0 0 20px rgba(201,162,39,0.18)',
        card: '0 8px 30px rgba(26,26,26,0.08)',
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
        blink: 'blink 1s step-end infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
