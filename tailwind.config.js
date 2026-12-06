/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Agricultural color palette
        earth: {
          50: '#f6f3f0',
          100: '#e8e0d6',
          200: '#d1c1b3',
          300: '#b8a18c',
          400: '#a08670',
          500: '#8b735f',
          600: '#735f4f',
          700: '#5d4c40',
          800: '#4d3f36',
          900: '#42362e',
        },
        forest: {
          50: '#f0f9f0',
          100: '#ddf2dd',
          200: '#bce5bc',
          300: '#8fd18f',
          400: '#5cb65c',
          500: '#339933',
          600: '#2d7d2d',
          700: '#266626',
          800: '#225222',
          900: '#1e441e',
        },
        sky: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        }
      },
      fontFamily: {
        'farmer': ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      }
    },
  },
  plugins: [],
};