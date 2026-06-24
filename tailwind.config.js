/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Geist", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        porcelain: "#FAF9F6",
        cream: "#F5F5DC",
        ink: "#1A1A2E",
        graphite: "#2D2D2D",
        cyan: "#00D9FF",
        amber: "#FFB800",
        sage: "#DCEBDD",
        mist: "#DCEEFF",
        lavender: "#EEE9FF",
      },
      boxShadow: {
        glass: "0 24px 80px rgba(105, 128, 160, 0.22)",
        glow: "0 0 42px rgba(0, 217, 255, 0.25)",
      },
    },
  },
  plugins: [],
};
