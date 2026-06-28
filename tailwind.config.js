/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0891B2',
          light: '#22D3EE',
          soft: '#CFFAFE',
          dark: '#0E7490',
          darker: '#164E63',
        },
        mint: {
          DEFAULT: '#059669',
          light: '#34D399',
          soft: '#D1FAE5',
        },
        'sky-bg': {
          DEFAULT: '#F0FAFB',
          50: '#ECFEFF',
          100: '#E0F2FE',
          200: '#BAE6FD',
        },
        'dental-dark': '#164E63',
        'dental-gray': { DEFAULT: '#64748B', light: '#94A3B8', muted: '#CBD5E1' },
        card: '#FFFFFF',
      },
      fontFamily: {
        display: ['Figtree', 'sans-serif'],
        body: ['"Noto Sans"', 'sans-serif'],
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(8,145,178,0.08)',
        card: '0 2px 12px rgba(8,145,178,0.06)',
        hover: '0 8px 32px rgba(8,145,178,0.14)',
        blue: '0 4px 20px rgba(8,145,178,0.25)',
      },
    },
  },
  plugins: [],
}
