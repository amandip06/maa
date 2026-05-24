/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Light mode - sage green palette
        sage: {
          50: '#f2f7f2',
          100: '#e0ede0',
          200: '#c1dbc0',
          300: '#94c293',
          400: '#63a462',
          500: '#3d8a3c',
          600: '#2d6e2c',
          700: '#245823',
          800: '#1e471d',
          900: '#193b18',
        },
        cream: {
          50: '#fefcf7',
          100: '#fdf8ec',
          200: '#faf0d4',
          300: '#f5e2af',
          400: '#edce80',
          500: '#e2b555',
        },
        // Dark mode - chocolate palette
        choco: {
          50: '#fdf6f0',
          100: '#fae8d8',
          200: '#f4cba8',
          300: '#eca671',
          400: '#e07d3c',
          500: '#c85f1e',
          600: '#a34715',
          700: '#7d3312',
          800: '#5a2410',
          900: '#3b170a',
          950: '#1e0b04',
        },
        cocoa: {
          900: '#1a0e08',
          800: '#2d1810',
          700: '#4a2518',
          600: '#6b3520',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Lato', 'sans-serif'],
        accent: ['Dancing Script', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'shimmer': 'shimmer 2s infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'shimmer-gradient': 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
      },
    },
  },
  plugins: [],
};
