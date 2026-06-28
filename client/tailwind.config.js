/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],

  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        secondary: "#1e40af",
        background: "#f8fafc",
        surface: "#ffffff",
        text: "#1f2937",
        muted: "#6b7280",
        danger: "#ef4444",
        success: "#22c55e"
      },

      boxShadow: {
        card: "0 4px 12px rgba(0,0,0,0.08)"
      },

      borderRadius: {
        xl: "1rem"
      }
    },
  },

  plugins: [],
};