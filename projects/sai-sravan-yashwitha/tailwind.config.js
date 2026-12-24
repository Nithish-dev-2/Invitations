/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        invitation: {
          ivory: '#F7F1EA',
          beige: '#EDE1D2',
          blush: '#E6D3C5',
          deepBrown: '#5C4336',
          maroon: '#6B4B3E',
          gold: '#C9A46A',
          pink: '#D6B7B0',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Lora', 'Inter', 'Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
