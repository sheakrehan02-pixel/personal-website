import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        foreground: '#F0E0B0',
        background: '#1A1A1A',
        graphite: '#2A2A2A',
        accent: '#C7A7A7',
        muted: '#8C7F8C',
        'dusty-rose': '#C7A7A7',
        'purple-gray': '#6E6A7A',
        'pale-yellow': '#F0E0B0',
        'dark-purple': '#8C7F8C',
        'soft-lavender': '#9A8F9A',
        'warm-gray': '#5A5A5A',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'monospace'],
        serif: ['var(--font-inter)', 'serif'], // Use Inter italic for serif effect
      },
    },
  },
  plugins: [],
}
export default config

