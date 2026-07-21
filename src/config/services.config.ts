/**
 * SERVICES CONFIGURATION
 */

export interface Service {
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const servicesConfig = {
  enabled: true,

  id: "services",

  badge: "My Services",

  title: "What I Do",

  subtitle:
    "Professional Digital Marketing, Graphic Design & Web Development Services",

  services: [
    {
      title: "Meta Ads",
      description:
        "Create high-converting Facebook & Instagram advertising campaigns to generate quality leads and sales.",
      icon: "Megaphone",
      color: "#1877F2",
    },

    {
      title: "Google Ads",
      description:
        "Run optimized Search, Display and Performance Max campaigns with maximum ROI.",
      icon: "BadgeDollarSign",
      color: "#EA4335",
    },

    {
      title: "Lead Generation",
      description:
        "Generate high-quality business leads using advanced digital marketing strategies.",
      icon: "Users",
      color: "#0EA5E9",
    },

    {
      title: "Social Media Management",
      description:
        "Complete management of Facebook, Instagram, LinkedIn and other social platforms.",
      icon: "Target",
      color: "#7C3AED",
    },

    {
      title: "SEO Optimization",
      description:
        "Improve website rankings on Google with technical SEO, on-page and off-page optimization.",
      icon: "Search",
      color: "#16A34A",
    },

    {
      title: "GMB Optimization",
      description:
        "Optimize your Google Business Profile for better local visibility and customer engagement.",
      icon: "MapPin",
      color: "#2563EB",
    },

    {
      title: "Brand Identity Design",
      description:
        "Professional logo, color palette, typography and complete brand identity design.",
      icon: "Palette",
      color: "#EC4899",
    },

    {
      title: "Landing Page Design",
      description:
        "Modern, responsive and high-converting landing pages for businesses and campaigns.",
      icon: "Layout",
      color: "#F97316",
    },

    {
      title: "Graphic Design",
      description:
        "Creative social media posts, banners, posters, brochures and marketing creatives.",
      icon: "PenTool",
      color: "#9333EA",
    },
  ],
};

export type ServicesConfig = typeof servicesConfig;