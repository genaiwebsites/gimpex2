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
        bg: {
          DEFAULT: "var(--bg)",
          2: "var(--bg-2)",
        },
        white: "var(--white)",
        ink: "var(--ink)",
        green: {
          DEFAULT: "var(--green)",
          2: "var(--green-2)",
        },
        lime: "var(--lime)",
        grey: "var(--grey)",
        line: {
          DEFAULT: "var(--line)",
          w: "var(--line-w)",
        },
      },
      fontFamily: {
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      borderRadius: {
        's': 'var(--r-s)',
        'm': 'var(--r-m)',
        'l': 'var(--r-l)',
        'x': 'var(--r-x)',
      },
      boxShadow: {
        'card': 'var(--sh)',
        'card-hover': 'var(--sh-h)',
      },
      animation: {
        marquee: 'mq 42s linear infinite',
      },
      keyframes: {
        mq: {
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
