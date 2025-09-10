/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'kodchasan': ['Kodchasan'],
      },
      backgroundImage: {
        'bg-nang': "url('/src/assets/nang.png')",
      },
    },
  },
  plugins: [],
}

