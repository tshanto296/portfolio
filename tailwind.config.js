/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pinklight: "#ff66b2",
        pinkdark: "#d63384",
        purpledark: "#4c0070",
      },
    },
  },
  plugins: [],
};
