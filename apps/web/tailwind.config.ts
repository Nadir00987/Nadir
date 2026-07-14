import type { Config } from 'tailwindcss'
const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#4F46E5', deep: '#312E81', light: '#818CF8' },
        accent: { DEFAULT: '#10B981', soft: '#D1FAE5' },
        'accent-warm': { DEFAULT: '#F59E0B' },
        success: '#22C55E', warning: '#F59E0B', danger: '#F87171',
        bg: 'var(--color-bg)', card: 'var(--color-card)',
        slate: { DEFAULT: '#1E293B', muted: '#64748B' },
        border: 'var(--color-border)',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      boxShadow: { card: 'var(--shadow-card)' },
      borderRadius: { xl: '12px' },
      keyframes: {
        'fade-in': { '0%': { opacity: '0', transform: 'translateY(4px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: { 'fade-in': 'fade-in 0.25s ease-out' },
    },
  },
  plugins: [],
}
export default config