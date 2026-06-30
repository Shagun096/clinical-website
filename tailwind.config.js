/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E75480',
          50: '#FDEFF3',
          100: '#FBDDE6',
          200: '#F6B9CC',
          300: '#F095B2',
          400: '#EB7199',
          500: '#E75480',
          600: '#D63166',
          700: '#B12551',
          800: '#8B1D40',
          900: '#65152E',
        },
        secondary: {
          DEFAULT: '#7C3AED',
          50: '#F2EBFD',
          100: '#E5D7FB',
          200: '#CBB0F7',
          300: '#B188F3',
          400: '#9761EF',
          500: '#7C3AED',
          600: '#6024C7',
          700: '#481B96',
          800: '#321365',
          900: '#1B0A35',
        },
        accent: {
          DEFAULT: '#14B8A6',
          50: '#E6FAF8',
          100: '#CCF5F0',
          400: '#2DD4C4',
          500: '#14B8A6',
          600: '#0F9384',
        },
        bg: '#FFF7FA',
        ink: '#1F2937',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(231, 84, 128, 0.25)',
        softer: '0 8px 30px -10px rgba(31, 41, 55, 0.12)',
        glass: '0 8px 32px 0 rgba(124, 58, 237, 0.15)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #E75480 0%, #7C3AED 100%)',
        'gradient-soft': 'linear-gradient(135deg, #FDEFF3 0%, #F2EBFD 100%)',
        'gradient-accent': 'linear-gradient(135deg, #14B8A6 0%, #7C3AED 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
    },
  },
  plugins: [],
}
