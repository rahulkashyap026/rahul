/**
 * ==========================================
 * CERTIFICATIONS CONFIGURATION
 * ==========================================
 */

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  description: string;
  skills: string[];
  verified: boolean;
  icon: string;
  color: string;
  url?: string;
}

export const certificationsConfig = {
  id: "certifications",

  badge: "Professional Certifications",

  title: "My Certifications",

  subtitle:
    "Professional certifications and technical achievements earned during my learning journey.",

  certifications: [
    {
      id: "digital-marketing",

      name: "Digital Marketing",

      issuer: "Universal CodeBox",

      year: "2025",

      icon: "BadgeCheck",

      color: "#2563EB",

      description:
        "Professional certification covering SEO, Google Ads, Meta Ads, Google Analytics, GMB Optimization, Lead Generation and Social Media Marketing.",

      skills: [
        "SEO",
        "Google Ads",
        "Meta Ads",
        "Analytics",
        "GMB",
      ],

      verified: true,

      url: "#",
    },

    {
      id: "graphic-design",

      name: "Graphic Designing",

      issuer: "Universal CodeBox",

      year: "2025",

      icon: "Palette",

      color: "#7C3AED",

      description:
        "Professional Graphic Designing certification using Canva, Photoshop and Illustrator.",

      skills: [
        "Canva",
        "Photoshop",
        "Illustrator",
        "Brand Identity",
      ],

      verified: true,

      url: "#",
    },

    {
      id: "adca",

      name: "ADCA",

      issuer: "AIM Computer Academy",

      year: "2025",

      icon: "Laptop",

      color: "#06B6D4",

      description:
        "Advanced Diploma in Computer Applications with Office, Excel, MIS and Tally.",

      skills: [
        "MS Office",
        "Excel",
        "MIS",
        "Tally",
      ],

      verified: true,

      url: "#",
    },

    {
      id: "ccc",

      name: "CCC",

      issuer: "NIELIT",

      year: "2022",

      icon: "Monitor",

      color: "#22C55E",

      description:
        "Course on Computer Concepts covering computer fundamentals and internet.",

      skills: [
        "Computer",
        "Internet",
        "MS Office",
      ],

      verified: true,

      url: "#",
    },
  ],
};