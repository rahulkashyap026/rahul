/**
 * ASSETS CONFIGURATION
 * =======================
 * Images, logos, icons, and media file paths
 */

export const assetsConfig = {
  // Logo &amp; Branding
  logo: {
    main: "/images/logo/logo.png",
    logoDark: "/images/logo/logo-dark.png",
    logoLight: "/images/logo/logo-light.png",
    favicon: "/favicon.ico",
    appleTouchIcon: "/apple-touch-icon.png",
    width: 40,
    height: 40,
  },

  // Profile Images
  profile: {
    avatar: "/images/profile/avatar.jpg",
    avatarFallback: "/images/profile/avatar-fallback.jpg",
    coverImage: "/images/profile/cover.jpg",
    width: 200,
    height: 200,
  },

  // Hero Section
  hero: {
    mainImage: "/images/hero/hero-image.jpg",
    backgroundImage: "/images/hero/hero-bg.jpg",
    overlayImage: "/images/hero/overlay.svg",
  },

  // About Section
  about: {
    mainImage: "/images/about/about-image.jpg",
    avatarCircle: "/images/about/avatar-circle.jpg",
    gallery: [
      "/images/about/gallery-1.jpg",
      "/images/about/gallery-2.jpg",
      "/images/about/gallery-3.jpg",
    ],
  },

  // Project Images (organized by project)
  projects: {
    norda: {
      folder: "/images/projects/norda",
      thumbnail: "/images/projects/norda/norda-thumb.jpg",
      images: [
        "/images/projects/norda/norda-1.jpg",
        "/images/projects/norda/norda-2.jpg",
        "/images/projects/norda/norda-3.jpg",
      ],
    },
    flow: {
      folder: "/images/projects/flow",
      thumbnail: "/images/projects/flow/flow-thumb.jpg",
      images: [
        "/images/projects/flow/flow-1.jpg",
        "/images/projects/flow/flow-2.jpg",
        "/images/projects/flow/flow-3.jpg",
      ],
    },
    craft: {
      folder: "/images/projects/craft",
      thumbnail: "/images/projects/craft/craft-thumb.jpg",
      images: [
        "/images/projects/craft/craft-1.jpg",
        "/images/projects/craft/craft-2.jpg",
      ],
    },
    aurora: {
      folder: "/images/projects/aurora",
      thumbnail: "/images/projects/aurora/aurora-thumb.jpg",
      images: [
        "/images/projects/aurora/aurora-1.jpg",
        "/images/projects/aurora/aurora-2.jpg",
      ],
    },
    lumea: {
      folder: "/images/projects/lumea",
      thumbnail: "/images/projects/lumea/lumea-thumb.jpg",
      images: [
        "/images/projects/lumea/lumea-1.jpg",
        "/images/projects/lumea/lumea-2.jpg",
      ],
    },
    ergo: {
      folder: "/images/projects/ergo",
      thumbnail: "/images/projects/ergo/ergo-thumb.jpg",
      images: [
        "/images/projects/ergo/ergo-1.jpg",
        "/images/projects/ergo/ergo-2.jpg",
      ],
    },
  },

  // Testimonial Images
  testimonials: {
    folder: "/images/testimonials",
    avatars: [
      "/images/testimonials/priya.jpg",
      "/images/testimonials/arjun.jpg",
      "/images/testimonials/sneha.jpg",
      "/images/testimonials/vikram.jpg",
      "/images/testimonials/divya.jpg",
      "/images/testimonials/rohit.jpg",
    ],
  },

  // Experience Company Logos
  experience: {
    folder: "/images/experience",
    logos: {
      amm: "/images/experience/amm-logo.png",
    },
  },

  // Education Institute Logos
  education: {
    folder: "/images/education",
    logos: {
      sjc: "/images/education/sjc-logo.png",
      aim: "/images/education/aim-logo.png",
      ucb: "/images/education/ucb-logo.png",
    },
  },

  // Videos
  videos: {
    folder: "/videos",
    craftStudioDemo: "/videos/craft-studio-demo.mp4",
    introVideo: "/videos/intro.mp4",
  },

  // Documents
  documents: {
    folder: "/documents",
    resume: "/documents/Rahul-Kashyap-Resume.pdf",
    cv: "/documents/Rahul-Kashyap-CV.pdf",
  },

  // OG Images (Social Sharing)
  social: {
    ogImage: "/images/og/og-image.jpg",
    twitterCard: "/images/og/twitter-card.jpg",
    linkedinImage: "/images/og/linkedin-image.jpg",
  },

  // Icons Configuration
  icons: {
    skills: {
      digital_marketing: "🎯",
      graphic_design: "🎨",
      web_development: "💻",
      soft_skills: "🌟",
      tools: "🛠️",
    },
    services: {
      seo: "📈",
      meta_ads: "📱",
      google_ads: "🔍",
      social_media: "💬",
      gmb: "📍",
      lead_generation: "🎯",
      graphic_design: "🎨",
      ui_ux: "✨",
      web_design: "🌐",
      web_development: "💻",
      landing_pages: "🎪",
      branding: "🏷️",
    },
    contact: {
      email: "📧",
      phone: "📱",
      location: "📍",
      message: "💬",
    },
  },

  // Image Optimization
  optimization: {
    quality: 80, // 1-100
    format: "webp", // "webp" | "jpg" | "png"
    sizes: {
      thumbnail: { width: 300, height: 300 },
      small: { width: 600, height: 600 },
      medium: { width: 900, height: 900 },
      large: { width: 1200, height: 1200 },
      fullwidth: { width: 1920, height: 1080 },
    },
  },
} as const;

export type AssetsConfig = typeof assetsConfig;
