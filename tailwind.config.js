/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#F4F5F9',
        surface: '#FFFFFF',
        borderline: '#E8EBF2',
        primary: {
          DEFAULT: '#4F46E5',
          hover: '#4338CA',
          tint: '#EEF2FF',
          border: '#C7D2FE',
        },
        accent: {
          DEFAULT: '#F59E0B',
          tint: '#FEF3C7',
          dark: '#B45309',
        },
      },
    },
  },
  plugins: [],
};
