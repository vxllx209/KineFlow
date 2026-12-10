import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        petroleo: "#123B50",
        azul: "#167D9A",
        turquesa: "#35B6AC",
        bg: "#F5F8FA",
        surface: "#FFFFFF",
        text: "#192D3A",
        muted: "#71818D",
        border: "#E3EAF0",
        success: "#25A879",
        warning: "#E9A23B",
        error: "#DC6262",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(18, 59, 80, 0.06)",
        card: "0 12px 40px rgba(18, 59, 80, 0.08)",
      },
      borderRadius: {
        xl: "14px",
        "2xl": "18px",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
