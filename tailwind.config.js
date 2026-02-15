
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'slow-spin': 'slow-spin 15s linear infinite',
        'rotate-rgb': 'rotate-rgb 8s linear infinite',
      },
    },
  },
  plugins: [],
}
