/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Editing-suite palette: near-black stage with a single "tally light" accent
        base: "#14161A",
        surface: "#1B1E24",
        surface2: "#21252C",
        line: "#2B2F38",
        ink: "#ECEAE4",
        muted: "#9AA0AC",
        rec: "#FF4B2B", // tally-light red — used sparingly for primary actions
        planning: "#5B8DEF",
        editing: "#F2A93B",
        completed: "#3ED598",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        "pulse-rec": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.35 },
        },
      },
      animation: {
        "pulse-rec": "pulse-rec 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
