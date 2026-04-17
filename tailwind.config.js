/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        deepdark: '#020617',
        neon: {
          cyan: '#22d3ee',
          purple: '#9333ea',
          emerald: '#10b981',
        },
      },
    },
  },
  plugins: [],
}
