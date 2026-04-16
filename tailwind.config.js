/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(207 72% 85%)",
        input: "hsl(207 72% 85%)",
        ring: "hsl(206 100% 54%)",
        background: "hsl(204 100% 97%)",
        foreground: "hsl(215 58% 12%)",
        primary: {
          DEFAULT: "hsl(210 100% 56%)",
          foreground: "hsl(0 0% 100%)"
        },
        secondary: {
          DEFAULT: "hsl(206 92% 92%)",
          foreground: "hsl(215 58% 12%)"
        },
        muted: {
          DEFAULT: "hsl(206 40% 92%)",
          foreground: "hsl(215 18% 40%)"
        },
        accent: {
          DEFAULT: "hsl(199 89% 48%)",
          foreground: "hsl(0 0% 100%)"
        },
        card: {
          DEFAULT: "hsla(0 0% 100% / 0.2)",
          foreground: "hsl(215 58% 12%)"
        },
        destructive: {
          DEFAULT: "hsl(0 84% 60%)",
          foreground: "hsl(0 0% 100%)"
        }
      },
      borderRadius: {
        lg: "1rem",
        md: "0.75rem",
        sm: "0.5rem"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(37, 99, 235, 0.18)"
      },
      fontFamily: {
        sans: ["'Manrope'", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
