import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}", "./content/**/*.md"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        forest: {
          DEFAULT: "#112D29",
          950: "#0A1B18",
          900: "#112D29",
          800: "#173A35",
          700: "#1F4A43",
          600: "#2A5E55",
          500: "#37766B",
          400: "#4F9183",
        },
        mint: {
          DEFAULT: "#B6E5C8",
          50: "#F0FAF4",
          100: "#E2F4E9",
          200: "#CDEDD9",
          300: "#B6E5C8",
          400: "#8FD4AB",
          500: "#63BC8A",
        },
        cream: {
          DEFAULT: "#F7F7F2",
          50: "#FCFCFA",
          100: "#F7F7F2",
          200: "#EFEFE8",
          300: "#E3E4DB",
        },
        ink: {
          DEFAULT: "#202523",
          900: "#202523",
          700: "#3A403D",
          500: "#5C635F",
          400: "#646B67",
          300: "#A7ACA8",
          200: "#CFD2CA",
          100: "#E5E6E0",
        },
        amber: {
          DEFAULT: "#E6B04B",
          100: "#FBF1DA",
          600: "#805814",
        },
        coral: {
          DEFAULT: "#E07A5F",
          100: "#FBE5DE",
          600: "#9E3F28",
        },
        sky: {
          DEFAULT: "#6FA8DC",
          100: "#E3EEF9",
          600: "#2F6397",
        },
      },
      opacity: { 8: "0.08" },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        en: ["var(--font-en)", "system-ui", "sans-serif"],
        ar: ["var(--font-ar)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 6vw, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 4.5vw, 3.5rem)", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.12", letterSpacing: "-0.015em" }],
        "display-sm": ["clamp(1.375rem, 2vw, 1.75rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17,45,41,0.04), 0 8px 24px -12px rgba(17,45,41,0.12)",
        lift: "0 1px 2px rgba(17,45,41,0.06), 0 24px 48px -24px rgba(17,45,41,0.25)",
        ring: "0 0 0 1px rgba(17,45,41,0.08)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "grow-x": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        "pulse-dot": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.6)", opacity: "0.4" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "grow-x": "grow-x 1s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
