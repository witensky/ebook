import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FFFFFF",
        surface: "#F8F9FB",
        surface2: "#F0F2F6",
        ink: "#0B1220",
        muted: "#5B6472",
        mutedLight: "#98A1B0",
        border: "#E9EBF1",
        borderStrong: "#DCE0E8",
        blue: "#2A5CE6",
        blueDark: "#1E45B8",
        blueLight: "#EEF3FE",
        orange: "#FF6A2B",
        orangeDark: "#E25518",
        orangeLight: "#FFF1E8",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      fontSize: {
        "display": ["3.5rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
      },
      borderRadius: {
        xl2: "20px",
        xl3: "28px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,18,32,0.04), 0 12px 32px -8px rgba(11,18,32,0.10)",
        card: "0 1px 2px rgba(11,18,32,0.03), 0 2px 10px -2px rgba(11,18,32,0.06)",
        button: "0 1px 2px rgba(11,18,32,0.06), 0 6px 16px -4px rgba(42,92,230,0.28)",
        buttonOrange: "0 1px 2px rgba(11,18,32,0.06), 0 6px 16px -4px rgba(255,106,43,0.32)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        rise: "rise 0.7s cubic-bezier(0.16,1,0.3,1) both",
        float: "float 6s ease-in-out infinite",
        fadeIn: "fadeIn 0.8s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
