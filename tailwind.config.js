// tailwind.config.js
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        'brand-green': '#A7D7C5', // Light Mint
        'brand-teal': '#5FB494',  // Darker Teal for accents
        'brand-dark': '#0F172A',  // Deep Navy for text/buttons
        'brand-light': '#F8FAFC', // Background gray/white
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Professional medical font
      },
      borderRadius: {
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}