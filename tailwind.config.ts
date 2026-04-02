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
        neon: {
          green: "#39FF14",
          dim: "#1a7a09",
          faint: "rgba(57,255,20,0.08)",
          border: "rgba(57,255,20,0.25)",
          glow: "rgba(57,255,20,0.5)",
        },
        base: {
          black: "#050505",
          900: "#080808",
          800: "#0d0d0d",
          700: "#111111",
        },
      },
      fontFamily: {
        mono: ["'Courier New'", "Courier", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 10px #39FF14, 0 0 30px rgba(57,255,20,0.3)",
        "neon-sm": "0 0 6px rgba(57,255,20,0.6)",
        "neon-lg": "0 0 20px #39FF14, 0 0 60px rgba(57,255,20,0.2)",
        "neon-inset": "inset 0 0 20px rgba(57,255,20,0.05)",
      },
      animation: {
        blink: "blink 1.2s step-end infinite",
        "pulse-neon": "pulseNeon 2s ease-in-out infinite",
        "scan-line": "scanLine 8s linear infinite",
        ticker: "ticker 30s linear infinite",
        flicker: "flicker 4s ease-in-out infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        pulseNeon: {
          "0%, 100%": { boxShadow: "0 0 6px rgba(57,255,20,0.4)" },
          "50%": { boxShadow: "0 0 18px rgba(57,255,20,0.8), 0 0 40px rgba(57,255,20,0.3)" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        flicker: {
          "0%, 95%, 100%": { opacity: "1" },
          "96%": { opacity: "0.6" },
          "97%": { opacity: "1" },
          "98%": { opacity: "0.4" },
          "99%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
