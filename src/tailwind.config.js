/** @type {import('tailwindcss').Config} */
export default {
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
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
      },
    },
  },
  plugins: [],
}