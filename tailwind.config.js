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
        "brand-blue": "#1d6bf3",
        "brand-blue-hover": "#1752c4",
        "brand-blue-light": "#eff6ff",
        "brand-dark": "#070a13",
        "brand-navy": "#0b1120",
        "brand-surface": "#ffffff",
        "brand-surface-subtle": "#f8fafc",
        "brand-border": "#e2e8f0",
        "brand-border-dark": "#1e293b",
        "brand-text": "#0f172a",
        "brand-muted": "#64748b",
        "surface-container-lowest": "#0e0e0e",
        "surface-tint": "#2563eb",
        "primary": "#2563eb",
        "on-background": "#0f172a",
        "surface": "#ffffff",
        "primary-container": "#2563eb",
        "surface-container-highest": "#f1f5f9",
        "surface-container-high": "#f8fafc",
        "secondary-container": "#e0f2fe",
        "on-surface": "#0f172a",
        "outline": "#94a3b8",
        "surface-dim": "#f8fafc",
        "on-surface-variant": "#475569",
        "surface-container-low": "#ffffff",
        "surface-container": "#f8fafc",
        "surface-variant": "#f1f5f9",
        "outline-variant": "#e2e8f0",
        "background": "#ffffff",
      },
      spacing: {
        "gutter": "24px",
        "margin-desktop": "40px",
        "container-max": "1280px",
        "unit": "8px",
        "margin-mobile": "16px"
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "'Inter'", "sans-serif"],
        display: ["'Outfit'", "'Plus Jakarta Sans'", "sans-serif"],
        "headline-lg": ["'Plus Jakarta Sans'", "sans-serif"],
        "label-md": ["'Plus Jakarta Sans'", "sans-serif"],
        "label-sm": ["'Plus Jakarta Sans'", "sans-serif"],
        "headline-lg-mobile": ["'Plus Jakarta Sans'", "sans-serif"],
        "body-md": ["'Plus Jakarta Sans'", "sans-serif"],
        "headline-md": ["'Plus Jakarta Sans'", "sans-serif"],
        "body-lg": ["'Plus Jakarta Sans'", "sans-serif"]
      },
      boxShadow: {
        'glow-blue': '0 0 40px -10px rgba(29, 107, 243, 0.35)',
        'glow-cyan': '0 0 35px -8px rgba(0, 209, 255, 0.4)',
        'card-hover': '0 12px 30px -10px rgba(0, 0, 0, 0.08), 0 4px 12px -4px rgba(0, 0, 0, 0.04)',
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
    require('@tailwindcss/typography'),
  ],
}