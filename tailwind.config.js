/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: { extend: { colors: { brand: '#16A34A', orange: '#F97316' }, fontFamily: { sans: ['Inter', 'sans-serif'] } } },
  plugins: []
}
