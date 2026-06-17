/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:      '#FDFAF7',
        surface: '#F5F0EB',
        border:  '#E8E0D8',
        dim:     '#A89B8C',
        muted:   '#7A6D62',
        ink:     '#2C2420',
        rose:    '#C9738A',
        'rose-l':'#F2D4DC',
        'rose-d':'#A85870',
        blush:   '#F7E8ED',
        sand:    '#E8D5C4',
        mauve:   '#9B7FA6',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
