import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { navy: "#0B192C", electric: "#1D4ED8", amber: "#D97706", paper: "#F8FAFC" },
    fontFamily: { sans: ["var(--font-inter)", "Arial", "sans-serif"], display: ["var(--font-jakarta)", "Arial", "sans-serif"] },
    boxShadow: { soft: "0 18px 55px rgba(11,25,44,.08)" }
  }},
  plugins: []
};
export default config;
