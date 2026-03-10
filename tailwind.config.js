/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        bgSoft: "rgb(var(--bg-soft) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        cardSoft: "rgb(var(--card-soft) / <alpha-value>)",
        stroke: "rgb(var(--stroke) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        accentStrong: "rgb(var(--accent-strong) / <alpha-value>)",
        textMain: "rgb(var(--text-main) / <alpha-value>)",
        textSub: "rgb(var(--text-sub) / <alpha-value>)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgb(var(--accent) / 0.25), 0 25px 45px rgb(var(--shadow) / 0.45)"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseSlow: "pulseSlow 3s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        pulseSlow: {
          "0%, 100%": { opacity: 0.55 },
          "50%": { opacity: 1 }
        }
      }
    }
  },
  plugins: []
};
