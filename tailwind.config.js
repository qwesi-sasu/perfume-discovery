/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        luxury: {
          cream: '#F5F1E8',
          pearl: '#E8E1D4',
          charcoal: '#1E1E1E',
          graphite: '#2B2B2B',
          gold: '#BFA36A',
          champagne: '#D8C39A',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxe: '0 10px 30px -12px rgba(30, 30, 30, 0.25)',
      },
      backgroundImage: {
        grain: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
};
