import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out forwards',
        slideUp: 'slideUp 0.5s ease-out forwards',
      },
      colors: {
        earth: {
          50: '#F6F3EE',
          100: '#ECE5DA',
          200: '#D8CCB5',
          300: '#C2B08D',
          400: '#A98E66',
          500: '#8C6D44',
          600: '#6E5434',
          700: '#4D3B25',
          800: '#33281A',
          900: '#1C160E'
        },
        sky: {
          50: '#F0F8FF',
          100: '#DBEEF9',
          200: '#B9DDF2',
          300: '#8EC7E6',
          400: '#5DAED8',
          500: '#3B93C4',
          600: '#2E74A0',
          700: '#245B7F',
          800: '#1C4664',
          900: '#133044'
        },
        meadow: {
          50: '#F0FAF5',
          100: '#D9F1E5',
          200: '#B8E3CC',
          300: '#8FD0B0',
          400: '#65B792',
          500: '#449A77',
          600: '#35795F',
          700: '#2B604D',
          800: '#234E3F',
          900: '#163429'
        }
      }
    },
  },
  plugins: [
  ],
}
export default config
