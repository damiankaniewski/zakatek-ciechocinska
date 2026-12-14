import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta z renderów: jasna elewacja, dębowe lamele, zieleń żywopłotów
        linen: "#F6F2EB",
        sand: "#ECE4D6",
        oak: "#A9824F",
        "oak-dark": "#8A6638",
        forest: "#26332B",
        "forest-light": "#3A4B3F",
        ink: "#1C1F1D",
        mist: "#6B6F69",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Manrope"', "Arial", "Helvetica", "sans-serif"],
      },
      backgroundImage: {
        render1: "url('/ciechocinska_front.jpg')",
        render1_mobile: "url('/ciechocinska_front_mobile.jpg')",
      },
    },
  },
  plugins: [],
} satisfies Config;
