/**
 * NAVIGATION CONFIGURATION
 * ========================
 * Menu items, links, and navigation structure
 */

export interface NavItem {
  id: string;
  label: string;
  name?: string;
  href: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  isExternal?: boolean;
  description?: string;
  icon?: string;
  badge?: string;
  badgeColor?: string;
  order: number;
}

export const navigationConfig = {
  // Main Navigation
  mainNav: [
    {
      id: "home",
      label: "Home",
      href: "/",
      target: "_self",
      isExternal: false,
      description: "Go to homepage",
      order: 1,
    },
    {
      id: "about",
      label: "About",
      href: "#about",
      target: "_self",
      isExternal: false,
      description: "Learn more about me",
      order: 2,
    },
    {
      id: "skills",
      label: "Skills",
      href: "#skills",
      target: "_self",
      isExternal: false,
      description: "My expertise and competencies",
      order: 3,
    },
    {
      id: "services",
      label: "Services",
      href: "#services",
      target: "_self",
      isExternal: false,
      description: "Services I offer",
      order: 4,
    },
    {
      id: "projects",
      label: "Projects",
      href: "#projects",
      target: "_self",
      isExternal: false,
      description: "Featured works and case studies",
      order: 5,
    },
    {
      id: "experience",
      label: "Experience",
      href: "#experience",
      target: "_self",
      isExternal: false,
      description: "Professional background",
      order: 6,
    },
    {
      id: "contact",
      label: "Contact",
      href: "#contact",
      target: "_self",
      isExternal: false,
      description: "Get in touch",
      order: 7,
    },
  ] as NavItem[],

  // Footer Navigation
  footerNav: {
    services: [
      {
        id: "seo",
        label: "SEO",
        href: "#services",
      },
      {
        id: "meta-ads",
        label: "Meta Ads",
        href: "#services",
      },
      {
        id: "google-ads",
        label: "Google Ads",
        href: "#services",
      },
      {
        id: "web-design",
        label: "Web Design",
        href: "#services",
      },
      {
        id: "graphic-design",
        label: "Graphic Design",
        href: "#services",
      },
    ],
    company: [
      {
        id: "about",
        label: "About",
        href: "#about",
      },
      {
        id: "projects",
        label: "Projects",
        href: "#projects",
      },
      {
        id: "testimonials",
        label: "Testimonials",
        href: "#testimonials",
      },
      {
        id: "blog",
        label: "Blog",
        href: "/blog",
      },
    ],
    resources: [
      {
        id: "portfolio",
        label: "Portfolio",
        href: "/",
      },
      {
        id: "case-studies",
        label: "Case Studies",
        href: "/case-studies",
      },
      {
        id: "faq",
        label: "FAQ",
        href: "/faq",
      },
    ],
    legal: [
      {
        id: "privacy",
        label: "Privacy Policy",
        href: "/privacy",
      },
      {
        id: "terms",
        label: "Terms of Service",
        href: "/terms",
      },
      {
        id: "cookies",
        label: "Cookie Policy",
        href: "/cookies",
      },
    ],
  },

  // Mobile Menu Configuration
  mobile: {
    enableSearch: true,
    showSocial: true,
    position: "left", // "left" | "right"
  },

  // Header Configuration
  header: {
    sticky: true,
    height: "4rem", // 64px
    showLogo: true,
    showNav: true,
    showCTA: true,
    cta: {
      label: "Get In Touch",
      href: "#contact",
    },
  },

  // Aliases for component compatibility
  links: [
    {
      id: "home",
      name: "Home",
      label: "Home",
      href: "/",
      target: "_self",
      isExternal: false,
      description: "Go to homepage",
      order: 1,
    },
    {
      id: "about",
      name: "About",
      label: "About",
      href: "#about",
      target: "_self",
      isExternal: false,
      description: "Learn more about me",
      order: 2,
    },
    {
      id: "skills",
      name: "Skills",
      label: "Skills",
      href: "#skills",
      target: "_self",
      isExternal: false,
      description: "My expertise and competencies",
      order: 3,
    },
    {
      id: "services",
      name: "Services",
      label: "Services",
      href: "#services",
      target: "_self",
      isExternal: false,
      description: "Services I offer",
      order: 4,
    },
    {
      id: "projects",
      name: "Projects",
      label: "Projects",
      href: "#projects",
      target: "_self",
      isExternal: false,
      description: "Featured works and case studies",
      order: 5,
    },
    {
      id: "experience",
      name: "Experience",
      label: "Experience",
      href: "#experience",
      target: "_self",
      isExternal: false,
      description: "Professional background",
      order: 6,
    },
    {
      id: "contact",
      name: "Contact",
      label: "Contact",
      href: "#contact",
      target: "_self",
      isExternal: false,
      description: "Get in touch",
      order: 7,
    },
  ] as NavItem[],
  cta: {
    label: "Get In Touch",
    href: "#contact",
  },
} as const;

export type NavigationConfig = typeof navigationConfig;
