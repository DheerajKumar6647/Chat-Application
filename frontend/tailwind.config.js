/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        app: 'var(--bg-app)',
        surface: 'var(--bg-surface)',
        sidebar: 'var(--bg-sidebar)',
        primary: 'var(--color-primary)',
        'primary-hover': 'var(--color-primary-hover)',
        'bubble-sent': 'var(--bubble-sent)',
        'bubble-received': 'var(--bubble-received)',
        main: 'var(--text-main)',
        secondary: 'var(--text-secondary)',
        line: 'var(--border-color)',
        online: 'var(--color-online)',
      },
    },
  },
  plugins: [],
};
