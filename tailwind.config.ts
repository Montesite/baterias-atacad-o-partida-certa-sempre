import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    screens: {
      xs: "375px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        heading: ["Montserrat", "sans-serif"],
        body: ["Open Sans", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        whatsapp: {
          DEFAULT: "hsl(var(--whatsapp))",
          foreground: "hsl(var(--whatsapp-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(30px) scale(0.97)" },
          "60%": { opacity: "1", transform: "translateY(-4px) scale(1.01)" },
          "80%": { transform: "translateY(2px) scale(0.995)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "fade-in-left": {
          "0%": { opacity: "0", transform: "translateX(-40px) scale(0.97)" },
          "60%": { opacity: "1", transform: "translateX(4px) scale(1.01)" },
          "80%": { transform: "translateX(-2px) scale(0.995)" },
          "100%": { opacity: "1", transform: "translateX(0) scale(1)" },
        },
        "fade-in-right": {
          "0%": { opacity: "0", transform: "translateX(40px) scale(0.97)" },
          "60%": { opacity: "1", transform: "translateX(-4px) scale(1.01)" },
          "80%": { transform: "translateX(2px) scale(0.995)" },
          "100%": { opacity: "1", transform: "translateX(0) scale(1)" },
        },
        "fade-in-scale": {
          "0%": { opacity: "0", transform: "scale(0.88)" },
          "60%": { opacity: "1", transform: "scale(1.03)" },
          "80%": { transform: "scale(0.99)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "whatsapp-pulse": {
          "0%, 100%": { transform: "scale(1)", boxShadow: "0 0 0 0 hsl(142 70% 40% / 0.3)" },
          "50%": { transform: "scale(1.03)", boxShadow: "0 0 0 8px hsl(142 70% 40% / 0)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "shimmer": {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "fade-in-left": "fade-in-left 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "fade-in-right": "fade-in-right 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "fade-in-scale": "fade-in-scale 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "whatsapp-pulse": "whatsapp-pulse 3s ease-in-out infinite",
        "float": "float 4s ease-in-out infinite",
        "shimmer": "shimmer 3s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
