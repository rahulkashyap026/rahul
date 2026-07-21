/**
 * SITE METADATA &amp; SEO CONFIGURATION
 * ===================================
 * Global site information, SEO metadata, and Open Graph settings
 * Used for meta tags, social sharing, and search engine optimization
 */

export const siteConfig = {
  // Site Identity
  siteName: "Rahul Kashyap - Digital Marketing &amp; Web Design Portfolio",
  title: "Rahul Kashyap - Digital Marketing &amp; Web Design Portfolio",
  shortTitle: "Rahul Kashyap",
  name: "Rahul Kashyap",
  author: "Rahul Kashyap",
  email: "rk3618973@gmail.com",
  url: "https://rahul-portfolio.vercel.app",
  siteUrl: "https://rahul-portfolio.vercel.app",
  ogImage: "https://rahul-portfolio.vercel.app/og-image.jpg",
  themeColor: "#111827",
  keywords: [
    "Digital Marketing",
    "SEO",
    "Meta Ads",
    "Google Ads",
    "Graphic Design",
    "UI/UX Design",
    "Web Development",
    "Portfolio",
    "Freelance",
  ],
  description:
    "Rahul Kashyap - Digital Marketing Professional, Graphic Designer, UI/UX Designer, and Frontend Web Developer. Specialized in SEO, Meta Ads, Google Ads, Web Development, and Graphic Design.",
  shortDescription: "Digital Marketing, Design &amp; Web Development Portfolio",
  
  // Language &amp; Locale
  language: "en-IN",
  locale: "en_IN",
  
  // Default Meta Tags
  defaultMetaTags: {
    charset: "UTF-8",
    viewport: "width=device-width, initial-scale=1.0",
    keywords:
      "Digital Marketing, SEO, Meta Ads, Google Ads, Graphic Design, UI/UX Design, Web Development, Portfolio, Freelance",
    author: "Rahul Kashyap",
    creator: "@rahulkashyap",
  },
  
  // Open Graph (Social Sharing)
  openGraph: {
    type: "website",
    title: "Rahul Kashyap - Digital Marketing &amp; Web Design Portfolio",
    description:
      "Explore my portfolio of digital marketing campaigns, graphic design work, UI/UX designs, and web development projects.",
    image: "https://rahul-portfolio.vercel.app/og-image.jpg",
    imageAlt: "Rahul Kashyap Portfolio",
    imageWidth: 1200,
    imageHeight: 630,
    url: "https://rahul-portfolio.vercel.app",
  },
  
  // Twitter Card
  twitterCard: {
    cardType: "summary_large_image",
    handle: "@rahulkashyap",
    creator: "@rahulkashyap",
    title: "Rahul Kashyap - Portfolio",
    description:
      "Digital Marketing Professional | Graphic Designer | UI/UX Designer | Frontend Web Developer",
    image: "https://rahul-portfolio.vercel.app/og-image.jpg",
    imageAlt: "Rahul Kashyap Portfolio",
  },
  
  // Structured Data (Schema.org)
  schema: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rahul Kashyap",
    url: "https://rahul-portfolio.vercel.app",
    image: "https://rahul-portfolio.vercel.app/images/profile/avatar.jpg",
    description:
      "Digital Marketing Professional, Graphic Designer, UI/UX Designer, and Frontend Web Developer",
    jobTitle: "Digital Marketing Professional | Graphic Designer | UI/UX Designer | Frontend Web Developer",
    knowsAbout: [
      "Digital Marketing",
      "SEO",
      "Meta Ads",
      "Google Ads",
      "Graphic Design",
      "UI/UX Design",
      "Web Development",
      "React.js",
      "Next.js",
    ],
    sameAs: [
      "https://linkedin.com/in/rahul-kashyap",
      "https://github.com/rahulkashyap",
      "https://instagram.com/rahulkashyap",
    ],
  },
  
  // Favicon &amp; Web App
  favicon: "/favicon.ico",
  appleTouchIcon: "/apple-touch-icon.png",
  webAppManifest: "/manifest.json",
  
  // SEO Settings
  seo: {
    enableSitemap: true,
    enableRobots: true,
    robotsContent: "index, follow",
    enableCanonical: true,
    alternateLanguages: [],
  },
  
  // Analytics
  analytics: {
    googleAnalytics: "G-XXXXXXXXXX", // Replace with actual GA ID
    gtmId: null,
    enabled: true,
  },
  
  // Security
  security: {
    contentSecurityPolicy: true,
    enableHTTPS: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;
