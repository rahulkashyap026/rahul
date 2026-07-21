/**
 * PERSONAL INFORMATION CONFIGURATION
 * =====================================
 * Manage all personal details, contact information, and professional identity
 * Edit these values to update personal information across the entire portfolio
 */

export const personalConfig = {
  // Basic Information
  fullName: "Rahul Kashyap",
  name: "Rahul Kashyap",
  initials: "RK",
  firstName: "Rahul",
  lastName: "Kashyap",
  
  // Professional Identity
  professionalTitle: "Digital Marketing Professional | Graphic Designer | UI/UX Designer | Frontend Web Developer",
  tagline: "Driving Growth Through Digital Marketing, Creative Design &amp; Modern Web Experiences.",
  
  // Location
  location: {
    city: "Kanpur",
    region: "Uttar Pradesh",
    country: "India",
    postal: "Naubasta",
    fullAddress: "Naubasta, Kanpur Nagar, Uttar Pradesh, India",
    coordinates: {
      latitude: 25.4358,
      longitude: 75.8857,
    },
  },
  
  // Contact Information
  contact: {
    email: "rk3618973@gmail.com",
    phone: "+91 8400364101",
    alternatePhone: null,
    whatsapp: "+91 8400364101",
  },
  
  // Professional Links
  links: {
    portfolio: "https://rahuldigital-portfolio.vercel.app",
    resume: "/documents/Rahul-Kashyap-Resume.pdf",
    downloadResume: true,
  },
  
  // Availability
  availability: {
    available: true,
    availableFor: "Freelance Projects, Full-time, Contracts",
    responseTime: "24 hours",
  },
  
  // Languages
  languages: [
    {
      name: "Hindi",
      proficiency: "Native",
      level: 5,
    },
    {
      name: "English",
      proficiency: "Fluent",
      level: 4,
    },
  ],
} as const;

export type PersonalConfig = typeof personalConfig;
