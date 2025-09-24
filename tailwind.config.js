/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* warm neutral */
        input: "var(--color-input)", /* subtle cream */
        ring: "var(--color-ring)", /* warm coffee brown */
        background: "var(--color-background)", /* warm off-white */
        foreground: "var(--color-foreground)", /* deep brown */
        primary: {
          DEFAULT: "var(--color-primary)", /* warm coffee brown */
          foreground: "var(--color-primary-foreground)", /* warm off-white */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* soft tan */
          foreground: "var(--color-secondary-foreground)", /* deep brown */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* deep red */
          foreground: "var(--color-destructive-foreground)", /* warm off-white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* subtle cream */
          foreground: "var(--color-muted-foreground)", /* medium brown */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* rich golden brown */
          foreground: "var(--color-accent-foreground)", /* deep brown */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* warm off-white */
          foreground: "var(--color-popover-foreground)", /* deep brown */
        },
        card: {
          DEFAULT: "var(--color-card)", /* subtle cream */
          foreground: "var(--color-card-foreground)", /* deep brown */
        },
        success: {
          DEFAULT: "var(--color-success)", /* forest green */
          foreground: "var(--color-success-foreground)", /* warm off-white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* golden amber */
          foreground: "var(--color-warning-foreground)", /* deep brown */
        },
        error: {
          DEFAULT: "var(--color-error)", /* deep red */
          foreground: "var(--color-error-foreground)", /* warm off-white */
        },
        surface: "var(--color-surface)", /* subtle cream */
        'text-primary': "var(--color-text-primary)", /* deep brown */
        'text-secondary': "var(--color-text-secondary)", /* medium brown */
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
        caption: ['Source Sans Pro', 'sans-serif'],
        data: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'fluid-xs': 'clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)',
        'fluid-sm': 'clamp(0.875rem, 0.8rem + 0.375vw, 1rem)',
        'fluid-base': 'clamp(1rem, 0.9rem + 0.5vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 1rem + 0.625vw, 1.25rem)',
        'fluid-xl': 'clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)',
        'fluid-2xl': 'clamp(1.5rem, 1.3rem + 1vw, 2rem)',
        'fluid-3xl': 'clamp(1.875rem, 1.6rem + 1.375vw, 2.5rem)',
        'fluid-4xl': 'clamp(2.25rem, 1.9rem + 1.75vw, 3rem)',
      },
      boxShadow: {
        'warm-sm': '0 1px 3px rgba(139, 69, 19, 0.1)',
        'warm': '0 4px 20px rgba(139, 69, 19, 0.1)',
        'warm-md': '0 6px 25px rgba(139, 69, 19, 0.15)',
        'warm-lg': '0 10px 40px rgba(139, 69, 19, 0.2)',
        'warm-xl': '0 20px 60px rgba(139, 69, 19, 0.25)',
      },
      animation: {
        "fade-in": "fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "slide-up": "slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "scale-in": "scaleIn 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
        "pulse-soft": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      transitionTimingFunction: {
        'warm': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}