import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warna utama
        cream: "#FFFBEA",
        greenDark: "#1B4332",
        orangeBright: "#FF7A00",
        orangeLight: "#FFB703",
        orangeSoft: "#FFD166",
        yellowWarm: "#FFE066",
      },
      backgroundImage: {
        "gradient-light":
          "linear-gradient(90deg, #1B4332, #FF7A00, #FFB703)",
        "gradient-dark":
          "linear-gradient(90deg, #FFF8E7, #FFA500, #FFE066)",
      },
    },
  },
  plugins: [],
};

export default config;