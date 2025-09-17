/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#4f46e5',
        'secondary': '#f97316',
        'background': '#f8fafc',
        'card': '#ffffff',
        'text-primary': '#1e293b',
        'text-secondary': '#64748b',
      },
    },
  },
  plugins: [],
}
