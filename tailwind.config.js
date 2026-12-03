import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // New Knightcube Cinematic Navy & Electric Blue Palette
        "kc-bg": "#061321",
        "kc-surface": "#0F172A",
        "kc-card": "#1E293B",
        "kc-accent": "#0EA5FF",
        "kc-highlight": "#38BDF8",
        "kc-text": "#F1F5F9",
        "kc-muted": "#94A3B8",

        // Preserved semantic tokens mapped to the new palette for legacy page compatibility
        "surface-container-lowest": "#040D17",
        "surface-tint": "#38BDF8",
        "primary": "#38BDF8",
        "on-background": "#F1F5F9",
        "surface": "#061321",
        "primary-container": "#0EA5FF",
        "surface-container-highest": "#1E293B",
        "surface-container-high": "#17253B",
        "secondary-container": "#0C4A6E",
        "on-surface": "#F1F5F9",
        "outline": "#64748B",
        "surface-dim": "#061321",
        "on-surface-variant": "#94A3B8",
        "surface-container-low": "#0B192C",
        "surface-container": "#0F172A",
        "surface-variant": "#1E293B",
        "outline-variant": "#1E3A5F",
        "background": "#061321",
      },
      spacing: {
        "gutter": "24px",
        "margin-desktop": "40px",
        "container-max": "1280px",
        "unit": "8px",
        "margin-mobile": "16px"
      },
      fontFamily: {
        "sans": ["Inter", "Poppins", "sans-serif"],
        "headline-lg": ["Poppins", "Inter", "sans-serif"],
        "label-md": ["Inter", "sans-serif"],
        "label-sm": ["Inter", "sans-serif"],
        "headline-lg-mobile": ["Poppins", "Inter", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
        "headline-md": ["Poppins", "Inter", "sans-serif"],
        "display": ["Poppins", "Inter", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"]
      },
      fontSize: {
        "headline-lg": ["32px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "600" }],
        "label-md": ["14px", { lineHeight: "1.2", letterSpacing: "0.02em", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "1.2", fontWeight: "600" }],
        "headline-lg-mobile": ["24px", { lineHeight: "1.2", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-md": ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        "display": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }]
      }
    },
  },
  plugins: [
    typography,
  ],
};