import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        grey: "#D8D3CE",
        green1: "#A28C80",
        green2: "#7B6153",
        green3: "#543C2F",
        green4: "#37241B",
        signature: "#555",
        signature_text: "#aaa",
      },
      backgroundImage: {
        render1: "url('/ciechocinska_front.jpg')",
        render1_mobile: "url('/ciechocinska_front_mobile.jpg')",
      },
      width: { "3/10": "30%" },
    },
  },
  plugins: [],
} satisfies Config;
