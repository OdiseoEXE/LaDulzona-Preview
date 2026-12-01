import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: { bosque: "#1E4432", natural: "#66834E", citrico: "#EF922E", crema: "#F5EBD8", marfil: "#FFFDF8", grafito: "#343B32" },
    fontFamily: { serif: ["var(--font-serif)", "serif"], sans: ["var(--font-sans)", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
