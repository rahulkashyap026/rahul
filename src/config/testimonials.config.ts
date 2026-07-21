/**
 * TESTIMONIALS CONFIGURATION
 * ============================
 * Client testimonials, reviews, and feedback
 */

export interface Testimonial {
  id: string;
  name: string;
  title: string; // Job title
  company: string;
  image?: string;
  quote: string;
  rating: number; // 1-5
  project?: string;
  verified?: boolean;
  date?: string; // YYYY-MM-DD
  link?: string; // LinkedIn or source link
}

export const testimonialsConfig = {
  // Section Settings
  enabled: true,
  id: "testimonials",
  title: "What Clients Say",
  subtitle: "Client Testimonials &amp; Reviews",
  description: "Real feedback from satisfied clients and collaborators",

  // Testimonials List
  testimonials: [
    {
      id: "testimonial-1",
      name: "Priya Sharma",
      title: "Marketing Manager",
      company: "Norda Skincare",
      image: "/images/testimonials/priya.jpg",
      quote:
        "Rahul transformed our brand identity completely. His design work is not just beautiful but strategic. The branding he created has significantly boosted our sales and customer recognition.",
      rating: 5,
      project: "Norda Skincare Branding",
      verified: true,
      date: "2025-06-15",
      link: "https://linkedin.com/in/priya-sharma",
    },
    {
      id: "testimonial-2",
      name: "Arjun Mehta",
      title: "Founder &amp; CEO",
      company: "Flow Analytics",
      image: "/images/testimonials/arjun.jpg",
      quote:
        "The dashboard UI Rahul designed is intuitive and elegant. Our users love the experience, and the engagement metrics have improved dramatically. Highly recommended!",
      rating: 5,
      project: "Flow Dashboard UI",
      verified: true,
      date: "2025-06-10",
      link: "https://linkedin.com/in/arjun-mehta",
    },
    {
      id: "testimonial-3",
      name: "Sneha Gupta",
      title: "Creative Director",
      company: "Craft Studio",
      image: "/images/testimonials/sneha.jpg",
      quote:
        "Working with Rahul on our portfolio website was seamless. He delivered a high-performance, beautiful site that perfectly showcases our work. His attention to detail is exceptional.",
      rating: 5,
      project: "Craft Studio Website",
      verified: true,
      date: "2025-06-05",
      link: "https://linkedin.com/in/sneha-gupta",
    },
    {
      id: "testimonial-4",
      name: "Vikram Singh",
      title: "Founder &amp; CEO",
      company: "Aurora Matcha",
      image: "/images/testimonials/vikram.jpg",
      quote:
        "The packaging design Rahul created has become a key differentiator for our products. Customers comment on the premium look and feel. Our sales increased significantly!",
      rating: 5,
      project: "Aurora Matcha Packaging",
      verified: true,
      date: "2025-05-20",
      link: "https://linkedin.com/in/vikram-singh",
    },
    {
      id: "testimonial-5",
      name: "Divya Patel",
      title: "Social Media Manager",
      company: "Lumea Cosmetics",
      image: "/images/testimonials/divya.jpg",
      quote:
        "The social media campaign designs were stunning and drove incredible engagement. Rahul's creative approach and professionalism made the entire process smooth.",
      rating: 5,
      project: "Lumea Social Campaign",
      verified: true,
      date: "2025-05-15",
      link: "https://linkedin.com/in/divya-patel",
    },
    {
      id: "testimonial-6",
      name: "Rohit Kumar",
      title: "Business Owner",
      company: "ErgoComfort",
      image: "/images/testimonials/rohit.jpg",
      quote:
        "Rahul built our e-commerce store from scratch, and it's been a game-changer. The platform is user-friendly, and we've seen consistent growth in online sales.",
      rating: 5,
      project: "ErgoComfort E-commerce Store",
      verified: true,
      date: "2025-05-10",
      link: "https://linkedin.com/in/rohit-kumar",
    },
  ] as Testimonial[],

  // Display Settings
  display: {
    layout: "carousel", // "carousel" | "grid" | "list"
    itemsPerRow: 3,
    showRating: true,
    showVerified: true,
    showProject: true,
    showImage: true,
    autoPlay: true,
    autoPlayInterval: 5000, // milliseconds
  },
} as const;

export type TestimonialsConfig = typeof testimonialsConfig;
