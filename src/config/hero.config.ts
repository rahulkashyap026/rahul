/**
 * HERO SECTION CONFIGURATION
 * ============================
 * Hero/Banner section content, images, and CTA buttons
 */

export const heroConfig = {
  // Section Settings
  enabled: true,
  id: "hero",
  fullHeight: true,
  backgroundType: "gradient", // "gradient" | "image" | "video"
  badge: "Digital Growth & Creative Design",
  headingLine1: "Hi, I'm Rahul 👋",
  headingLine2: "Kashyap",
  subheading: "Digital Marketing Professional | Graphic Designer | Frontend Web Developer",
  description:
    "",
  primaryCta: {
    label: "View My Work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Get In Touch",
    href: "#contact",
  },  
  metrics: [
    { id: "projects", label: "hi", value: 5, prefix: "+", suffix: undefined },
    { id: "clients", label: "Clients", value: 15, prefix: "+", suffix: undefined },
    { id: "experience", label: "Ex", value: 1, prefix: undefined, suffix: "+ yrs" },
    { id: "awards", label: "Awards", value: 8, prefix: undefined, suffix: undefined },
  ],
  
  // Content
  content: {
    // Main Heading
    heading: {
      main: "Driving Growth Through Digital Marketing, Creative Design &amp; Modern Web Experiences",
      sub: "Digital Marketing Professional | Graphic Designer | UI/UX Designer | Frontend Web Developer",
      highlight: "Digital Marketing, Creative Design &amp; Web Development",
    },

    // Description
    description:
      "I help businesses build a strong online presence through strategic digital marketing, stunning visual design, and high-performing web solutions. Let's transform your ideas into results.",

    // Features/Highlights (optional badges)
    highlights: [
      {
        icon: "⚡",
        text: "High-Performance Solutions",
      },
      {
        icon: "🎨",
        text: "Creative Excellence",
      },
      {
        icon: "📈",
        text: "Results-Driven",
      },
      {
        icon: "🚀",
        text: "Modern Technologies",
      },
    ],
  },

  // Call-to-Action Buttons
  cta: {
    primary: {
      label: "View My Work",
      href: "#projects",
      variant: "primary",
      icon: "arrow-right",
      onClick: null,
    },
    secondary: {
      label: "Get In Touch",
      href: "#contact",
      variant: "outline",
      icon: "message",
      onClick: null,
    },
  },

  // Visual Elements
  visual: {
    showImage: true,
    image: {
      src: "/images/hero/hero-image.jpg",
      alt: "Rahul Kashyap - Digital Marketing Professional",
      width: 500,
      height: 500,
    },
    showAvatar: false,
    avatar: {
      src: "/images/profile/avatar.jpg",
      alt: "Rahul Kashyap",
    },
    showBackground: true,
    background: {
      type: "gradient",
      value: "from-indigo-500 via-purple-200 to-pink-500",
      opacity: 1,
    },
    particles: {
      enabled: true,
      count: 50,
      speed: "slow",
    },
  },

  // Animation Settings
  animation: {
    enabled: true,
    type: "slide-fade",
    stagger: true,
    duration: 0.8,
  },

  // Scroll Indicator
  scrollIndicator: {
    enabled: true,
    label: "Scroll to explore",
    icon: "chevron-down",
  },
} as const;

export type HeroConfig = typeof heroConfig;
