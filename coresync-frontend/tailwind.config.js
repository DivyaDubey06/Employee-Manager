/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          light: '#C2E7D9',
          DEFAULT: '#A8D5BA',
          dark: '#85B697',
        },
        mint: {
          light: '#F2FAF5',
          DEFAULT: '#D8F3DC',
          dark: '#B7E4C7',
        },
        forest: {
          light: '#B5E2C9',
          DEFAULT: '#95D5B2',
          dark: '#74C69D',
        },
        ivory: {
          DEFAULT: '#FAFAF5',
          dark: '#F3F3E8',
        },
        accent: {
          lavender: '#E2D4F0',
          coral: '#F7A399',
          skyblue: '#A8DADC',
          gold: '#FFE066',
          peach: '#FBC490',
        }
      },
      borderRadius: {
        '3xl': '24px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}
