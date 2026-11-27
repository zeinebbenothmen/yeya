/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#06245f',
        blue: '#0878c9',
        aqua: '#43d6c3',
        ink: '#10203a',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 55px rgba(7, 31, 74, 0.09)',
      },
    },
  },
  plugins: [],
};
