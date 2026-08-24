/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#09F95B',
          dark: '#07d850',
          dim: '#06b843'
        },
        ink: {
          900: '#000000',
          800: '#050807',
          700: '#0a0f0c'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        brand: '0 0 0 1px rgba(9,249,91,0.35), 0 12px 40px -12px rgba(9,249,91,0.45)',
        'brand-lg': '0 0 60px -12px rgba(9,249,91,0.55)'
      },
      animation: {
        float: 'float 14s ease-in-out infinite',
        'float-slow': 'float 22s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 7s ease-in-out infinite',
        nudge: 'nudge 2s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(0, -40px, 0) scale(1.08)' }
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.15)' }
        },
        nudge: {
          '0%, 100%': { opacity: '0.65', transform: 'translateY(0)' },
          '50%': { opacity: '1', transform: 'translateY(5px)' }
        }
      }
    }
  },
  plugins: []
}
