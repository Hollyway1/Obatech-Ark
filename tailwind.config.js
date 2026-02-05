/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // enable dark mode via class
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brandPurple: "#775ED0",
        brandBlue: "#5C7AEA",
        brandCyan: "#00D4FF",
        darkGray: "#1F2937",
        lightGray: "#F3F4F6",
      },
      backgroundImage: {
        "gradient-light": "linear-gradient(135deg, #775ED0, #5C7AEA, #00D4FF)",
        "gradient-dark": "linear-gradient(135deg, #5C3ACD, #7A4DE8, #00B8FF)",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "bounce-slow": "bounce 2s infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(40px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      transitionProperty: {
        colors: "background-color, border-color, color, fill, stroke",
      },
    },
  },
  plugins: [],
};
