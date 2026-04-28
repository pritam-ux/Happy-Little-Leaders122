/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'Poppins', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Nunito', 'system-ui', 'sans-serif'],
      },
      colors: {
        sky2: '#BEE3F8',
        sun: '#FFE7A0',
        peach: '#FFD6BA',
        mint: '#C8F4DE',
        lilac: '#E2D6FF',
        ink: '#1F2A44',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(31, 42, 68, 0.18)',
        pop: '0 18px 40px -12px rgba(255, 122, 89, 0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        wiggle: 'wiggle 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
