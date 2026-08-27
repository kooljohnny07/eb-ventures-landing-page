/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B3D6B',
        'navy-deep': '#082A4D',
        leaf: '#2F9E5B',
        citrus: '#F2994A',
        crimson: '#E5484D',
        mist: '#F3F9FC',
        ink: '#10202C',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 40px -15px rgba(11, 61, 107, 0.25)',
      },
    },
  },
  plugins: [],
}
