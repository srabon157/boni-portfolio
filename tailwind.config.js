/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "#F6F1E8",
        limestone: "#ECE5D9",
        obsidian: "#1A1714",
        terracotta: "#9B6B43",
        bronze: "#B48356",
        sage: "#4A5E54",
        maritime: "#38505A",
        ink: "#2E2924",
        muted: "#6B6258",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      boxShadow: {
        editorial: "0 20px 50px -15px rgba(26, 23, 20, 0.12)",
        card: "0 14px 36px -12px rgba(26, 23, 20, 0.10), 0 4px 12px -4px rgba(155, 107, 67, 0.08)",
      },
    },
  },
  plugins: [],
};
