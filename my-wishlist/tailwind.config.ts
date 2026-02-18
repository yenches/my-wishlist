import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",        // <-- Важно: сканируем папку app
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // <-- Важно: сканируем папку components
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b", // Глубокий черный
        surface: "#18181b",    // Цвет карточек
        border: "#27272a",     // Цвет границ
        primary: "#8b5cf6",    // Фиолетовый акцент
      },
      animation: {
        "fade-in-up": "fadeInUp 0.5s ease-out forwards",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;