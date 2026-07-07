/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: "#0A0A0F",
        panel: "#12121A",
        accent: "#6366F1",
        accent2: "#22D3EE",
        bull: "#22C55E",
        bear: "#EF4444",
      },
      backgroundImage: {
        "grid-fade": "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.15), transparent 60%)",
      },
    },
  },
  plugins: [],
}
