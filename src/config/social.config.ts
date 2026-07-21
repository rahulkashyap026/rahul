/**
 * SOCIAL LINKS CONFIGURATION
 */

export interface SocialLink {
  id: string;
  name: string;
  platform: string;
  url: string;
  icon: string;
  color?: string;
  description?: string;
  followers?: number;
  featured?: boolean;
  order?: number;
}

export const socialConfig = {
  primary: [
  {
    id: "linkedin",
    name: "LinkedIn",
    platform: "linkedin",
    url: "https://www.linkedin.com/in/rahul-kashyap-67666030a/",
    icon: "Linkedin",
    color: "#0A66C2",
    description: "Connect on LinkedIn",
    featured: true,
    order: 1,
  },
  {
    id: "instagram",
    name: "Instagram",
    platform: "instagram",
    url: "http://instagram.com/official.rahulk024/",
    icon: "Instagram",
    color: "#E1306C",
    description: "Follow on Instagram",
    featured: true,
    order: 2,
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    platform: "whatsapp",
    url: "https://wa.me/918400364101",
    icon: "MessageCircle",
    color: "#25D366",
    description: "Chat on WhatsApp",
    featured: true,
    order: 3,
  },

  ] as SocialLink[],

  additional: [] as SocialLink[],

  items: [
    {
      id: "linkedin",
      name: "LinkedIn",
      platform: "linkedin",
      url: "https://linkedin.com/in/your-linkedin",
      icon: "linkedin",
      color: "#0A66C2",
      description: "Connect on LinkedIn",
      featured: true,
      order: 1,
    },
    {
      id: "instagram",
      name: "Instagram",
      platform: "instagram",
      url: "https://instagram.com/your-instagram",
      icon: "instagram",
      color: "#E1306C",
      description: "Follow on Instagram",
      featured: true,
      order: 2,
    },
    {
      id: "whatsapp",
      name: "WhatsApp",
      platform: "whatsapp",
      url: "https://wa.me/919999999999",
      icon: "whatsapp",
      color: "#25D366",
      description: "Chat on WhatsApp",
      featured: true,
      order: 3,
    },
  ] as SocialLink[],

  display: {
    showPrimary: true,
    showAdditional: false,
    layout: "grid",
    itemsPerRow: 3,
    showLabels: true,
    showDescriptions: false,
    openInNewTab: true,
  },
} as const;

export type SocialConfig = typeof socialConfig;