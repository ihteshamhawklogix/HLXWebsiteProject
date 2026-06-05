/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        navy: {
          50: "#eef2fb",
          100: "#d4ddf3",
          200: "#a9bbe7",
          300: "#7e99db",
          400: "#3f5fb8",
          500: "#10398f",
          600: "#00256a",
          700: "#001e57",
          800: "#001844",
          900: "#001233",
          DEFAULT: "#00256a",
        },
        brandred: {
          50: "#fdeaee",
          100: "#f9c5cf",
          200: "#f08ca0",
          300: "#e44f6c",
          400: "#d2294b",
          500: "#c1032b",
          600: "#a30224",
          700: "#82021d",
          800: "#600115",
          900: "#40010e",
          DEFAULT: "#c1032b",
        },
        gold: {
          50: "#fff8e6",
          100: "#ffeab3",
          200: "#ffd866",
          300: "#fcc62e",
          400: "#f0b400",
          500: "#e8ab00",
          600: "#c79200",
          700: "#9c7300",
          DEFAULT: "#e8ab00",
        },
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(0, 37, 106, 0.18)",
        "card-hover": "0 22px 50px -16px rgba(0, 37, 106, 0.28)",
      },
      backgroundImage: {
        "navy-gradient":
          "linear-gradient(135deg, #001233 0%, #00256a 55%, #10398f 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
