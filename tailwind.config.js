/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        neon: "#00ff99",  // neon green accent
        dark: "#0d0d0d",  // dark background
      },
      boxShadow: {
        neon: "0 0 10px #00ff99, 0 0 20px #00ff99", // glowing neon
      },
    },
  },
  plugins: [],
}
