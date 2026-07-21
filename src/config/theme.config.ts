/**
 * THEME &amp; STYLING CONFIGURATION
 * ==============================
 * All colors, fonts, animations, and design tokens
 * Centralized design system for consistent styling
 */

export const themeConfig = {
  // Theme Mode
  mode: {
    default: "dark", // "dark" | "light" | "system"
    enableToggle: true,
    systemDefault: true,
  },
  defaultTheme: "dark",
  enableSystem: true,

  // Color Palette
  colors: {
    // Primary Colors
    primary: {
      light: "#6366f1",
      dark: "#4f46e5",
      darker: "#4338ca",
      lighter: "#818cf8",
    },

    // Secondary Colors
    secondary: {
      light: "#ec4899",
      dark: "#db2777",
      darker: "#be185d",
      lighter: "#f472b6",
    },

    // Accent Colors
    accent: {
      light: "#f59e0b",
      dark: "#d97706",
      darker: "#b45309",
      lighter: "#fbbf24",
    },

    // Neutral Colors
    neutral: {
      50: "#f9fafb",
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      400: "#9ca3af",
      500: "#6b7280",
      600: "#4b5563",
      700: "#374151",
      800: "#1f2937",
      900: "#111827",
      950: "#030712",
    },

    // Background Colors
    background: {
      light: "#ffffff",
      dark: "#0f172a",
      darker: "#020617",
      card: "#1e293b",
    },

    // Text Colors
    text: {
      light: "#111827",
      dark: "#f1f5f9",
      muted: "#6b7280",
      mutedDark: "#94a3b8",
    },

    // Border Colors
    border: {
      light: "#e5e7eb",
      dark: "#1e293b",
      darker: "#0f172a",
    },

    // Status Colors
    status: {
      success: "#10b981",
      error: "#ef4444",
      warning: "#f59e0b",
      info: "#3b82f6",
    },

    // Gradient Colors
    gradient: {
      primary: "from-indigo-500 to-purple-600",
      secondary: "from-pink-500 to-rose-500",
      accent: "from-amber-400 to-orange-500",
      cool: "from-blue-500 to-cyan-500",
      warm: "from-orange-400 to-pink-500",
      dark: "from-slate-900 to-slate-800",
    },
  },

  // Typography
  typography: {
    // Font Families
    fonts: {
      sans: "'Inter', 'Helvetica Neue', sans-serif",
      serif: "'Merriweather', 'Georgia', serif",
      mono: "'Fira Code', 'Courier New', monospace",
      display: "'Poppins', 'Playfair Display', sans-serif",
    },

    // Font Sizes
    fontSize: {
      xs: "0.75rem", // 12px
      sm: "0.875rem", // 14px
      base: "1rem", // 16px
      lg: "1.125rem", // 18px
      xl: "1.25rem", // 20px
      "2xl": "1.5rem", // 24px
      "3xl": "1.875rem", // 30px
      "4xl": "2.25rem", // 36px
      "5xl": "3rem", // 48px
      "6xl": "3.75rem", // 60px
      "7xl": "4.5rem", // 72px
    },

    // Font Weights
    fontWeight: {
      thin: 100,
      extralight: 200,
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900,
    },

    // Line Heights
    lineHeight: {
      none: 1,
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2,
    },

    // Letter Spacing
    letterSpacing: {
      tighter: "-0.05em",
      tight: "-0.025em",
      normal: "0em",
      wide: "0.025em",
      wider: "0.05em",
      widest: "0.1em",
    },
  },

  // Spacing Scale
  spacing: {
    0: "0",
    1: "0.25rem", // 4px
    2: "0.5rem", // 8px
    3: "0.75rem", // 12px
    4: "1rem", // 16px
    5: "1.25rem", // 20px
    6: "1.5rem", // 24px
    8: "2rem", // 32px
    10: "2.5rem", // 40px
    12: "3rem", // 48px
    16: "4rem", // 64px
    20: "5rem", // 80px
    24: "6rem", // 96px
  },

  // Border Radius
  borderRadius: {
    none: "0",
    xs: "0.25rem", // 4px
    sm: "0.375rem", // 6px
    base: "0.5rem", // 8px
    md: "0.75rem", // 12px
    lg: "1rem", // 16px
    xl: "1.5rem", // 24px
    "2xl": "2rem", // 32px
    "3xl": "3rem", // 48px
    full: "9999px",
  },

  // Box Shadows
  boxShadow: {
    none: "none",
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    base: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    dark: "0 10px 40px rgba(0, 0, 0, 0.3)",
    glow: "0 0 20px rgba(99, 102, 241, 0.3)",
  },

  // Transitions &amp; Animations
  transitions: {
    // Duration
    duration: {
      150: "150ms",
      300: "300ms",
      500: "500ms",
      700: "700ms",
      1000: "1000ms",
    },

    // Easing Functions
    easing: {
      linear: "linear",
      in: "cubic-bezier(0.4, 0, 1, 1)",
      out: "cubic-bezier(0, 0, 0.2, 1)",
      inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
      easeInQuad: "cubic-bezier(0.11, 0, 0.5, 0)",
      easeOutQuad: "cubic-bezier(0.5, 1, 0.89, 1)",
      easeInCubic: "cubic-bezier(0.32, 0, 0.67, 0)",
      easeOutCubic: "cubic-bezier(0.33, 1, 0.68, 1)",
    },

    // Standard Transitions
    default: "all 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    colors: "background-color 300ms cubic-bezier(0.4, 0, 0.2, 1), color 300ms cubic-bezier(0.4, 0, 0.2, 1), border-color 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    transform: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    opacity: "opacity 300ms cubic-bezier(0.4, 0, 0.2, 1)",
  },

  // Z-Index Scale
  zIndex: {
    hide: -1,
    auto: "auto",
    base: 0,
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    backdrop: 1040,
    offcanvas: 1050,
    modal: 1060,
    popover: 1070,
    tooltip: 1080,
  },

  // Breakpoints
  breakpoints: {
    xs: "320px",
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },

  // Animation Configuration
  animation: {
    // Framer Motion defaults
    duration: 0.5,
    delay: 0.1,
    staggerChildren: 0.05,
    
    // Common animations
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.5 },
    },
    slideInUp: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 20 },
      transition: { duration: 0.5 },
    },
    slideInDown: {
      initial: { opacity: 0, y: -20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
      transition: { duration: 0.5 },
    },
    slideInLeft: {
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -20 },
      transition: { duration: 0.5 },
    },
    slideInRight: {
      initial: { opacity: 0, x: 20 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 20 },
      transition: { duration: 0.5 },
    },
    scaleIn: {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.9 },
      transition: { duration: 0.5 },
    },
  },
} as const;

export type ThemeConfig = typeof themeConfig;
