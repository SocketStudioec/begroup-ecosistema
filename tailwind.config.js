/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './para-ti/index.html', './para-empresas/index.html', './para-contadores/index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          DEFAULT: '#042396',
          dark: '#031A70',
          deep: '#020F45',
        },
        cyan: {
          DEFAULT: '#16C0E6',
          soft: '#E3F7FC',
        },
        ink: '#0A0F2C',
        paper: '#F8F9FC',
        mist: '#EEF1F8',
        line: '#DDE3F0',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '76rem',
      },
    },
  },
  plugins: [],
}
