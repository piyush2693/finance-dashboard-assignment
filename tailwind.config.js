export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        surface2: "var(--surface2)",
        surface3: "var(--surface3)",
        border: "var(--border)",
        border2: "var(--border2)",
        text1: "var(--text)",
        text2: "var(--text2)",
        text3: "var(--text3)",
        accent: "#6c63ff",
        accent2: "#9b94ff",
        green: "#22c07a",
        red: "#f25c6e",
        gold: "#f0c040",
        blue: "#4d9fff",
        purple: "#a78bfa",
        "app-bg": "#0b0f1a",
      },
      backgroundImage: {
        "soft-grid":
          "linear-gradient(to right, rgba(255, 255, 255, 0.012) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.012) 1px, transparent 1px)",
        "soft-glow":
          "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.06) 0%, transparent 75%)",
      },
    },
  },
  plugins: [],
};

