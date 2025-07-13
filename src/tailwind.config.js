/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Это ключевая строка для ручного переключения тем
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cosmic: {
          dark: '#0F0F1C',
          navy: '#1A1A2E',
          neon: '#00DDEB',
          purple: '#7B68EE',
          light: '#E6E6FA',
        },
        // Добавляем семантические цвета для удобства
        primary: {
          DEFAULT: 'var(--color-primary)',
          dark: 'var(--color-primary-dark)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          dark: 'var(--color-accent-dark)',
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
      },
      // Добавляем CSS-переменные для динамического изменения тем
      backgroundColor: {
        skin: {
          base: 'var(--color-bg-base)',
          inverted: 'var(--color-bg-inverted)',
          card: 'var(--color-bg-card)',
        },
      },
      textColor: {
        skin: {
          base: 'var(--color-text-base)',
          inverted: 'var(--color-text-inverted)',
          muted: 'var(--color-text-muted)',
        },
      },
    },
  },
  plugins: [],
};