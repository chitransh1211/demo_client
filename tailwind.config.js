import forms from '@tailwindcss/forms'

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundColor: {
        banner: "#1f6db2",
        cstm: "#D70040",
        btn: "#f45c43",
        "btn-hover": "#eb3349",
      },
      colors: {
        cstm: "#D70040",
        "custom-green": "#10B981",
        btn: "#f45c43",
        "btn-hover": "#f4f4f4",
      },
      backgroundImage: {
        "custom-pattern": "url('/path/to/your/image.png')",
        "custom-gradient": "linear-gradient(to right, #ff7e5f, #feb47b)",
        accept: "linear-gradient(to right, #74D680, #378B29)",
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        firaSans: ['"Fira Sans"', 'sans-serif'],
      },
      // keep existing animations
      keyframes: {
        slideDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        infiniteSlider: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(calc(-250px * 5))" },
        },
        // 👇 Added marquee animation
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        slideDown: 'slideDown 0.4s ease-out',
        'infinite-slider': 'infiniteSlider 20s linear infinite',
        // 👇 Added marquee animation
        marquee: "marquee 15s linear infinite",
      },
    },
  },
  plugins: [forms],
};
