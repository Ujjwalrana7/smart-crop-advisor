/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        earth: {
          50:  '#f7f5f0',
          100: '#ede8dc',
          200: '#d9cfba',
          300: '#c0ae8e',
          400: '#a68e68',
          500: '#8f7450',
          600: '#735c3e',
          700: '#5a4631',
          800: '#3d2f21',
          900: '#211811',
        },
        leaf: {
          50:  '#f0faf0',
          100: '#dcf5dc',
          200: '#b5eab5',
          300: '#82d682',
          400: '#4dbe4d',
          500: '#2d9e2d',
          600: '#1f7d1f',
          700: '#165e16',
          800: '#0d3f0d',
          900: '#062006',
        },
        amber: {
          50:  '#fefce8',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0d3f0d 0%, #1f7d1f 40%, #2d9e2d 70%, #4dbe4d 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)',
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.2)',
        'glass-sm': '0 4px 16px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.15)',
        glow: '0 0 30px rgba(45,158,45,0.4)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
