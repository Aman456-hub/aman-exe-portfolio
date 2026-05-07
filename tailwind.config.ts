import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        void: "#02030a",
        plasma: "#00f0ff",
        ember: "#ff5f1f",
        aurora: "#7cffd4",
        signal: "#d8ff3e",
      },
      boxShadow: {
        holo: "0 0 48px rgba(0, 240, 255, 0.24), inset 0 0 30px rgba(124, 255, 212, 0.08)",
      },
      keyframes: {
        scan: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(100%)" } },
        drift: { "0%,100%": { transform: "translate3d(0,0,0)" }, "50%": { transform: "translate3d(18px,-24px,0)" } },
        pulseGlow: { "0%,100%": { opacity: ".45" }, "50%": { opacity: "1" } },
      },
      animation: {
        scan: "scan 4s linear infinite",
        drift: "drift 9s ease-in-out infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
