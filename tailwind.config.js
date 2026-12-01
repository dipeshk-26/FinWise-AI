/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#05060f',
          900: '#0a0c1c',
          850: '#0f1226',
          800: '#151831',
          700: '#1d2140',
          600: '#2a2f55',
        },
        brand: {
          50: '#eef0ff',
          100: '#e0e3ff',
          200: '#c4caff',
          300: '#9da6ff',
          400: '#7480fc',
          500: '#525cf5',
          600: '#3f44e0',
          700: '#3334b8',
          800: '#2b2c91',
          900: '#26276f',
        },
        accent: {
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
        },
        sky: {
          400: '#38bdf8',
          500: '#0ea5e9',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(99, 102, 241, 0.45)',
        'glow-accent': '0 0 40px -10px rgba(168, 85, 247, 0.5)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #525cf5 0%, #a855f7 50%, #38bdf8 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(82,92,245,0.15) 0%, rgba(168,85,247,0.15) 50%, rgba(56,189,248,0.12) 100%)',
      },
    },
  },
  plugins: [],
};
