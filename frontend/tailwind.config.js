// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // 💡 This is the crucial line you need to add or change:
  darkMode: 'class', 
  
  content: [
    // Your files here, e.g.,
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}