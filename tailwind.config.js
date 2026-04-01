/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        luxury: {
          black: '#070707',
          charcoal: '#0f0f10',
          gold: '#C9A86A',
          champagne: '#E4C27A',
          glass: {
            100: 'rgba(255, 255, 255, 0.06)',
            200: 'rgba(255, 255, 255, 0.1)',
            300: 'rgba(255, 255, 255, 0.14)'
          }
        }
      },
      boxShadow: {
        glow: '0 0 30px rgba(201, 168, 106, 0.35)',
        'glow-soft': '0 0 15px rgba(228, 194, 122, 0.25)',
        'glass-depth': '0 12px 40px rgba(0, 0, 0, 0.5)'
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
        34: '8.5rem'
      },
      backgroundImage: {
        'luxury-radial': 'radial-gradient(circle at top, rgba(201,168,106,0.15), rgba(7,7,7,1) 60%)'
      }
    }
  },
  plugins: [require('@tailwindcss/typography')],
};
