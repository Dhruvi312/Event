/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        surface: "#060e20",
        "surface-container-low": "#091328",
        "surface-container": "#0f1930",
        "surface-bright": "rgba(31, 43, 73, 0.6)",
        primary: "#a3a6ff",
        secondary: "#34b5fa",
        tertiary: "#ffb148",
        "on-surface-variant": "#a3aac4",
        "outline-variant": "rgba(64, 72, 93, 0.15)",
        "primary-dim": "#6063ee",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-electric': 'linear-gradient(135deg, #a3a6ff, #34b5fa)',
      },
      boxShadow: {
        'electric-ambient': '0 20px 40px rgba(0, 0, 0, 0.4)',
        'electric-glow': '0 0 15px rgba(163, 166, 255, 0.4)',
        'electric-inner': 'inset 0 0 10px rgba(163, 166, 255, 0.2)',
      }
    },
  },
  plugins: [],
}
