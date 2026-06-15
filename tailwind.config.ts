import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7C3AED',
          'purple-light': '#A78BFA',
          blue: '#3B82F6',
          'blue-dark': '#1D4ED8',
          glow: '#8B5CF6',
        },
        surface: {
          bg: '#0A0A0F',
          card: '#13131A',
          border: '#1E1E2E',
          muted: '#2A2A3D',
        },
        text: {
          primary: '#F8F8FF',
          secondary: '#9CA3AF',
          accent: '#C4B5FD',
        },
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, #0A0A0F 0%, #1A0B2E 50%, #0D1B3E 100%)',
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'float-slow': 'float 5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config

