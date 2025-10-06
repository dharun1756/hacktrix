/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all files in src
    "./public/index.html"          // If index.html uses Tailwind classes
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}