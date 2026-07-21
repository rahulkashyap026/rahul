/**
 * ABOUT SECTION CONFIGURATION
 * ==========================================
 * Premium About Section Configuration
 */

export const aboutConfig = {
  // =========================
  // SECTION
  // =========================
  enabled: true,
  id: "about",

  // =========================
  // HEADER
  // =========================
  badge: "ABOUT ME",

  heading: "Digital Marketer with",

  title: "Creativity & Strategy.",

  subtitle:
    "Helping brands grow through Digital Marketing, Graphic Design and Modern Frontend Development.",

  // =========================
  // IMAGE
  // =========================
  image: "/images/about/about-image.png",

  // =========================
  // DESCRIPTION
  // =========================
  description:
    "I am Rahul Kashyap, a passionate Digital Marketing Professional, Graphic Designer, UI/UX Designer and Frontend Web Developer. I create high-performing digital experiences that combine creativity, strategy and modern technology.",

  paragraphs: [
    "I specialize in SEO, Google Ads, Meta Ads, Social Media Marketing, Graphic Design and Frontend Development.",

    "My goal is to help businesses build a strong online presence through creative branding, modern UI design and performance-driven marketing.",

    "Every project is crafted with attention to detail, user experience and measurable business growth.",
  ],

  // =========================
  // SKILLS
  // =========================
  skills: [
    "SEO Optimization",
    "Meta Ads",
    "Google Ads",
    "Graphic Design",
    "Frontend Development",
    "UI / UX Design",
    "Landing Pages",
    "Brand Identity",
  ],

  // =========================
  // CONTACT
  // =========================
  contact: {
    location: {
      title: "Location",
      subtitle: "Kanpur Nagar, Uttar Pradesh",
      icon: "map-pin",
    },

    phone: {
      title: "Phone",
      subtitle: "+91 8400364101",
      icon: "phone",
    },

    email: {
      title: "Email",
      subtitle: "rk3618973@gmail.com",
      icon: "mail",
    },
  },

  // =========================
  // BUTTONS
  // =========================
  buttons: {
    primary: {
      label: "Download Resume",
      href: "/documents/Rahul-Kashyap-Resume.pdf",
    },

    secondary: {
      label: "Hire Me",
      href: "#contact",
    },
  },

  // =========================
  // FLOATING CARDS
  // =========================
  floatingCards: {
    experience: {
      value: "2+",
      label: "Years Experience",
    },

    projects: {
      value: "25+",
      label: "Projects Completed",
    },

    satisfaction: {
      value: "100%",
      label: "Client Satisfaction",
    },
  },

  // =========================
  // STATS
  // =========================
  stats: [
    {
      id: "projects",
      value: "25+",
      label: "Projects",
    },

    {
      id: "clients",
      value: "15+",
      label: "Happy Clients",
    },

    {
      id: "experience",
      value: "2+",
      label: "Years Experience",
    },

    {
      id: "success",
      value: "100%",
      label: "Success Rate",
    },
  ],

  // =========================
  // EXPERIENCE
  // =========================
  experience: [
    {
      year: "2024 - Present",
      company: "Freelance",
      role: "Digital Marketing & Web Development",
    },
  ],

  // =========================
  // SERVICES
  // =========================
  services: [
    "Digital Marketing",
    "SEO",
    "Google Ads",
    "Meta Ads",
    "Graphic Design",
    "Landing Page Design",
    "UI / UX Design",
    "Frontend Development",
  ],

  // =========================
  // SOCIAL PROOF
  // =========================
  achievements: [
    {
      number: "25+",
      title: "Projects Delivered",
    },

    {
      number: "15+",
      title: "Happy Clients",
    },

    {
      number: "2+",
      title: "Years Experience",
    },

    {
      number: "100%",
      title: "Client Satisfaction",
    },
  ],
} as const;

export type AboutConfig = typeof aboutConfig;