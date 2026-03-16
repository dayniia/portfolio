/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#121212",
          secondary: "#18181b",
          card: "#1e1e24",
        },
        accent: {
          purple: "#a78bfa",
          pink: "#f472b6",
          blue: "#60a5fa",
          rose: "#f4a9a8",
          lavender: "#c4b5fd",
          amber: "#fbbf24",
        },
        text: {
          cream: "#f3f4f6",
          warm: "#e5e7eb",
          muted: "#9ca3af",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      boxShadow: {
        glow: "0 0 20px rgba(167, 139, 250, 0.15)",
        "glow-pink": "0 0 20px rgba(244, 114, 182, 0.15)",
        card: "0 4px 24px rgba(0,0,0,0.4)",
        "card-hover": "0 8px 40px rgba(167, 139, 250, 0.2)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "float-slower": "float 14s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
