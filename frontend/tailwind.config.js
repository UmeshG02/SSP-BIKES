/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        velocity: {
          black: '#060608',
          dark: '#0e0e12',
          card: 'rgba(15, 15, 20, 0.6)',
          border: 'rgba(255, 255, 255, 0.07)',
          borderRed: 'rgba(255, 0, 60, 0.2)',
          red: '#ff003c',
          redHover: '#ff2a5f',
          redGlow: 'rgba(255, 0, 60, 0.3)',
          gray: '#9ca3af',
          light: '#f3f4f6',
        }
      },
      fontFamily: {
        heading: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 15px rgba(255, 0, 60, 0.3)',
        'neon-strong': '0 0 25px rgba(255, 0, 60, 0.6)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
