export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        deep: "#050505",
        surface: "#0f0f0f",
        panel: "#111111",
        border: "#181818",
        glow: {
          DEFAULT: "#22d3ee",
          cyan: "#2dd4bf",
          purple: "#8b5cf6",
        },
        muted: "#9ca3af",
      },
      boxShadow: {
        glow: "0 20px 60px rgba(15, 23, 42, 0.45), 0 0 0 1px rgba(56, 189, 248, 0.12)",
        neon: "0 0 0 1px rgba(56, 189, 248, 0.08), 0 8px 30px rgba(56, 189, 248, 0.16), 0 0 60px rgba(56, 189, 248, 0.08)",
        "neon-soft":
          "0 0 0 1px rgba(129, 140, 248, 0.12), 0 8px 24px rgba(56, 189, 248, 0.1)",
      },
      backdropBlur: {
        xl: "30px",
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at top left, rgba(56, 189, 248, 0.16), transparent 30%), radial-gradient(circle at bottom right, rgba(168, 85, 247, 0.12), transparent 28%)",
      },
    },
  },
  plugins: [],
};
