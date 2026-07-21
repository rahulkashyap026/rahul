/**
 * PROJECTS CONFIGURATION
 * =======================
 * Portfolio projects, case studies, and work samples
 */

export interface ProjectImage {
  id: string;
  src: string;
  alt: string;
  title?: string;
  description?: string;
  width?: number;
  height?: number;
}

export interface ProjectVideo {
  id: string;
  type: "video" | "youtube" | "vimeo";
  url: string;
  thumbnail?: string;
  title?: string;
  duration?: string;
}

export interface ResultMetric {
  id: string;
  label: string;
  value: string;
  icon?: string;
  color?: string;
  description?: string;
  trend?: "up" | "down";
}

export interface CaseStudy {
  id: string;
  overview: string;
  challenge: string;
  solution: string;
  outcome: string;
  learnings?: string[];
  metrics?: ResultMetric[];
}

export interface RawProject {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  subcategory?: string;
  images: ProjectImage[];
  videos?: ProjectVideo[];
  youtubeEmbeds?: string[]; // YouTube URLs
  thumbnail: string;
  client?: string;
  year?: number;
  duration?: string;
  role?: string;
  team?: string[];
  budget?: {
    value?: number;
    currency?: string;
  };
  results?: {
    title: string;
    metrics: ResultMetric[];
    description?: string;
  };
  caseStudy?: CaseStudy;
  tools: string[];
  technologies?: string[];
  liveUrl?: string;
  githubUrl?: string;
  behanceUrl?: string;
  dribbbleUrl?: string;
  featured?: boolean;
  order?: number;
  tags?: string[];
  testimonial?: {
    quote: string;
    author: string;
    role?: string;
    company?: string;
  };
}

export const projectsConfig = {
  // Section Settings
  enabled: true,
  id: "projects",
  title: "Featured Projects",
  subtitle: "Portfolio Showcase",
  description:
    "A selection of my best work across design, development, and marketing. Each project represents a unique challenge and successful solution.",

  // Projects Array
  projects: [
    {
      id: "norda-skincare",
      title: "Norda Skincare Branding",
      shortDescription: "Premium brand identity design for a luxury skincare line",
      fullDescription:
        "Comprehensive brand identity design for Norda Skincare, a premium skincare brand inspired by Scandinavian minimalism. The project included logo design, packaging design, visual identity guidelines, and marketing collaterals.",
      category: "Graphic Design",
      subcategory: "Branding",
      images: [
        {
          id: "norda-1",
          src: "/images/projects/norda/norda-1.jpg",
          alt: "Norda Skincare brand identity",
          title: "Brand Identity",
        },
        {
          id: "norda-2",
          src: "/images/projects/norda/norda-2.jpg",
          alt: "Norda Skincare packaging design",
          title: "Packaging Design",
        },
        {
          id: "norda-3",
          src: "/images/projects/norda/norda-3.jpg",
          alt: "Norda Skincare marketing materials",
          title: "Marketing Materials",
        },
      ],
      videos: [],
      youtubeEmbeds: [],
      thumbnail: "/images/projects/norda/norda-thumb.jpg",
      client: "Norda Skincare",
      year: 2025,
      duration: "4 weeks",
      role: "Graphic Designer &amp; Brand Strategist",
      team: ["Design Lead"],
      results: {
        title: "Project Results",
        description: "The brand identity successfully positioned Norda Skincare as a premium product in the market",
        metrics: [
          {
            id: "recognition",
            label: "Brand Recognition",
            value: "+95%",
            color: "bg-blue-500",
            icon: "📈",
          },
          {
            id: "engagement",
            label: "Customer Engagement",
            value: "+120%",
            color: "bg-purple-500",
            icon: "💬",
          },
          {
            id: "growth",
            label: "Social Media Growth",
            value: "+85%",
            color: "bg-pink-500",
            icon: "📱",
          },
        ],
      },
      caseStudy: {
        id: "norda-case-study",
        overview:
          "Norda Skincare needed a distinctive brand identity for their premium product line. The design concept emphasized minimalism, purity, and Scandinavian aesthetics.",
        challenge:
          "Create a brand identity that stands out in the competitive skincare market while maintaining a premium, luxurious feel that appeals to health-conscious consumers.",
        solution:
          "Developed a cohesive brand identity with clean typography, sophisticated color palette, and minimalist design elements. Designed comprehensive packaging, labels, business cards, and marketing materials.",
        outcome:
          "Successfully launched the brand with 95% brand recognition increase and strong customer engagement across all platforms. The brand became a market leader in premium skincare.",
        learnings: [
          "Importance of consistent brand messaging",
          "Market positioning through design",
          "Luxury brand aesthetics",
        ],
      },
      tools: ["Adobe Illustrator", "Canva", "Adobe Photoshop"],
      technologies: ["Design", "Branding"],
      featured: true,
      order: 1,
      tags: ["Branding", "Luxury", "Skincare", "Packaging"],
      testimonial: {
        quote:
          "Rahul transformed our brand identity completely. His design work is not just beautiful but strategic. The branding he created has significantly boosted our sales and customer recognition.",
        author: "Priya Sharma",
        role: "Marketing Manager",
        company: "Norda Skincare",
      },
    },
    {
      id: "flow-dashboard",
      title: "Flow Dashboard UI",
      shortDescription: "Clean and intuitive dashboard UI for SaaS analytics platform",
      fullDescription:
        "Designed a comprehensive dashboard UI for a SaaS analytics platform. The interface features real-time data visualization, user-friendly navigation, and modern design principles optimized for both desktop and mobile views.",
      category: "Web Design",
      subcategory: "UI/UX",
      images: [
        {
          id: "flow-1",
          src: "/images/projects/flow/flow-1.jpg",
          alt: "Flow Dashboard main interface",
        },
        {
          id: "flow-2",
          src: "/images/projects/flow/flow-2.jpg",
          alt: "Flow Dashboard data visualization",
        },
        {
          id: "flow-3",
          src: "/images/projects/flow/flow-3.jpg",
          alt: "Flow Dashboard mobile view",
        },
      ],
      videos: [],
      youtubeEmbeds: [],
      thumbnail: "/images/projects/flow/flow-thumb.jpg",
      client: "Flow Analytics",
      year: 2025,
      duration: "3 weeks",
      role: "UI/UX Designer",
      results: {
        title: "Results",
        metrics: [
          {
            id: "satisfaction",
            label: "User Satisfaction",
            value: "4.8/5",
            color: "bg-green-500",
          },
          {
            id: "time",
            label: "Time on Dashboard",
            value: "+45%",
            color: "bg-blue-500",
          },
          {
            id: "adoption",
            label: "Feature Adoption",
            value: "+78%",
            color: "bg-purple-500",
          },
        ],
      },
      caseStudy: {
        id: "flow-case-study",
        overview:
          "Flow Analytics required a modern dashboard design to help users visualize complex financial data in an intuitive way.",
        challenge:
          "Design a dashboard that makes complex financial data easy to understand while maintaining visual hierarchy, performance, and accessibility.",
        solution:
          "Created a clean, modern UI with intuitive navigation, smart data visualization using charts and graphs, responsive design, and color coding for quick insights.",
        outcome:
          "Dashboard received 4.8/5 user satisfaction rating with 45% increase in daily active users and 78% adoption of premium features.",
      },
      tools: ["Figma", "Adobe XD"],
      technologies: ["UI Design", "UX Design", "Data Visualization"],
      featured: true,
      order: 2,
      tags: ["Dashboard", "Analytics", "SaaS", "UI/UX"],
      testimonial: {
        quote:
          "The dashboard UI Rahul designed is intuitive and elegant. Our users love the experience, and the engagement metrics have improved dramatically. Highly recommended!",
        author: "Arjun Mehta",
        role: "Founder",
        company: "Flow Analytics",
      },
    },
    {
      id: "craft-studio",
      title: "Craft Studio Website",
      shortDescription: "Modern website for a digital creative studio",
      fullDescription:
        "Developed a stunning portfolio website for Craft Studio, a digital agency. The site showcases their work with modern design, smooth animations, excellent user experience, and optimized performance.",
      category: "Web Development",
      images: [
        {
          id: "craft-1",
          src: "/images/projects/craft/craft-1.jpg",
          alt: "Craft Studio homepage",
        },
        {
          id: "craft-2",
          src: "/images/projects/craft/craft-2.jpg",
          alt: "Craft Studio portfolio section",
        },
      ],
      videos: [
        {
          id: "craft-video",
          type: "video",
          url: "/videos/craft-studio-demo.mp4",
          title: "Website Walkthrough",
        },
      ],
      youtubeEmbeds: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
      thumbnail: "/images/projects/craft/craft-thumb.jpg",
      client: "Craft Studio",
      year: 2025,
      duration: "5 weeks",
      role: "Frontend Developer &amp; Designer",
      results: {
        title: "Performance Metrics",
        metrics: [
          {
            id: "speed",
            label: "Page Speed",
            value: "95/100",
            color: "bg-green-500",
          },
          {
            id: "conversion",
            label: "Conversion Rate",
            value: "+156%",
            color: "bg-blue-500",
          },
          {
            id: "seo",
            label: "SEO Score",
            value: "98/100",
            color: "bg-purple-500",
          },
        ],
      },
      caseStudy: {
        id: "craft-case-study",
        overview:
          "Craft Studio needed a website that reflects their creative excellence and attracts high-quality clients.",
        challenge:
          "Build a high-performing, visually stunning website that showcases portfolio effectively while maintaining fast load times and SEO optimization.",
        solution:
          "Developed with React/Next.js, Tailwind CSS, and Framer Motion. Implemented lazy loading, image optimization, smooth animations, and SEO best practices.",
        outcome:
          "Achieved 95 Lighthouse score, 156% increase in conversions, and 98 SEO score. Website became a top-performing portfolio.",
      },
      tools: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
      technologies: ["Next.js", "React", "TypeScript", "Animation"],
      liveUrl: "https://craft-studio.vercel.app",
      githubUrl: "https://github.com/rahul/craft-studio",
      featured: true,
      order: 3,
      tags: ["Web Development", "Portfolio", "Agency", "Performance"],
      testimonial: {
        quote:
          "Working with Rahul on our portfolio website was seamless. He delivered a high-performance, beautiful site that perfectly showcases our work. His attention to detail is exceptional.",
        author: "Sneha Gupta",
        role: "Creative Director",
        company: "Craft Studio",
      },
    },
    {
      id: "aurora-matcha",
      title: "Aurora Matcha Packaging",
      shortDescription: "Premium packaging design for authentic Japanese matcha",
      fullDescription:
        "Created elegant packaging design for Aurora Matcha that reflects the purity and tradition of authentic Japanese matcha. Design emphasizes natural ingredients and premium quality.",
      category: "Graphic Design",
      subcategory: "Packaging",
      images: [
        {
          id: "aurora-1",
          src: "/images/projects/aurora/aurora-1.jpg",
          alt: "Aurora Matcha packaging front",
        },
        {
          id: "aurora-2",
          src: "/images/projects/aurora/aurora-2.jpg",
          alt: "Aurora Matcha packaging design",
        },
      ],
      videos: [],
      youtubeEmbeds: [],
      thumbnail: "/images/projects/aurora/aurora-thumb.jpg",
      client: "Aurora Matcha",
      year: 2024,
      duration: "3 weeks",
      role: "Packaging Designer",
      results: {
        title: "Sales Impact",
        metrics: [
          { id: "sales", label: "Sales Increase", value: "+89%", color: "bg-green-500" },
          { id: "recall", label: "Brand Recall", value: "92%", color: "bg-blue-500" },
          { id: "reviews", label: "Customer Reviews", value: "4.9/5", color: "bg-purple-500" },
        ],
      },
      caseStudy: {
        id: "aurora-case-study",
        overview:
          "Aurora Matcha required premium packaging that communicates authenticity and quality to health-conscious consumers.",
        challenge:
          "Design packaging that stands out on retail shelves while maintaining traditional Japanese aesthetics and conveying premium quality.",
        solution:
          "Created minimalist packaging with premium materials suggestion, calming color palette, authentic typography, and elegant design elements.",
        outcome:
          "Packaging design contributed to 89% sales increase and 4.9/5 customer review rating. Became a bestseller in multiple retailers.",
      },
      tools: ["Adobe Illustrator", "Adobe Photoshop"],
      featured: true,
      order: 4,
      tags: ["Packaging", "Product Design", "Matcha", "Premium"],
      testimonial: {
        quote:
          "The packaging design Rahul created has become a key differentiator for our products. Customers comment on the premium look and feel. Our sales increased significantly!",
        author: "Vikram Singh",
        role: "CEO",
        company: "Aurora Matcha",
      },
    },
    {
      id: "lumea-social",
      title: "Lumea Social Campaign",
      shortDescription: "Multi-platform social media marketing campaign design",
      fullDescription:
        "Designed comprehensive social media campaign for Lumea Cosmetics across Instagram and Facebook. Created engaging visuals, story content, and promotional graphics that increased brand awareness significantly.",
      category: "Digital Marketing",
      subcategory: "Social Media",
      images: [
        {
          id: "lumea-1",
          src: "/images/projects/lumea/lumea-1.jpg",
          alt: "Lumea social media campaign",
        },
        {
          id: "lumea-2",
          src: "/images/projects/lumea/lumea-2.jpg",
          alt: "Lumea Instagram posts",
        },
      ],
      videos: [],
      youtubeEmbeds: [],
      thumbnail: "/images/projects/lumea/lumea-thumb.jpg",
      client: "Lumea Cosmetics",
      year: 2025,
      duration: "4 weeks",
      role: "Social Media Strategist &amp; Designer",
      results: {
        title: "Campaign Results",
        metrics: [
          { id: "engagement", label: "Engagement Rate", value: "+145%", color: "bg-pink-500" },
          { id: "reach", label: "Reach", value: "2.5M+", color: "bg-blue-500" },
          { id: "conversion", label: "Conversion", value: "+98%", color: "bg-green-500" },
        ],
      },
      caseStudy: {
        id: "lumea-case-study",
        overview:
          "Lumea Cosmetics launched new product line and needed integrated social media campaign to drive awareness and sales.",
        challenge:
          "Create engaging content that drives both awareness and conversions across multiple social platforms.",
        solution:
          "Developed cohesive visual identity, created daily posts, story content, reels, and promotional graphics with clear CTAs.",
        outcome:
          "Campaign achieved 145% engagement increase, 2.5M+ reach, and 98% conversion increase. Most successful campaign to date.",
      },
      tools: ["Canva", "Adobe Photoshop", "Adobe Illustrator"],
      featured: true,
      order: 5,
      tags: ["Social Media", "Marketing", "Cosmetics", "Campaign"],
      testimonial: {
        quote:
          "The social media campaign designs were stunning and drove incredible engagement. Rahul's creative approach and professionalism made the entire process smooth and enjoyable.",
        author: "Divya Patel",
        role: "Social Media Manager",
        company: "Lumea Cosmetics",
      },
    },
    {
      id: "ergocomfort-ecommerce",
      title: "ErgoComfort E-commerce Store",
      shortDescription: "Complete e-commerce website for ergonomic furniture brand",
      fullDescription:
        "Built a full-featured e-commerce store for ErgoComfort, a premium ergonomic furniture brand. Includes product catalog, shopping cart, payment integration, and inventory management system.",
      category: "Web Development",
      subcategory: "E-commerce",
      images: [
        {
          id: "ergo-1",
          src: "/images/projects/ergo/ergo-1.jpg",
          alt: "ErgoComfort homepage",
        },
        {
          id: "ergo-2",
          src: "/images/projects/ergo/ergo-2.jpg",
          alt: "ErgoComfort product page",
        },
      ],
      videos: [],
      youtubeEmbeds: [],
      thumbnail: "/images/projects/ergo/ergo-thumb.jpg",
      client: "ErgoComfort",
      year: 2024,
      duration: "6 weeks",
      role: "Full-Stack Developer",
      results: {
        title: "Business Results",
        metrics: [
          { id: "revenue", label: "Monthly Revenue", value: "$45K+", color: "bg-green-500" },
          { id: "customers", label: "Customer Count", value: "1,200+", color: "bg-blue-500" },
          { id: "aov", label: "Average Order", value: "$350", color: "bg-purple-500" },
        ],
      },
      caseStudy: {
        id: "ergo-case-study",
        overview:
          "ErgoComfort needed an e-commerce platform to sell premium ergonomic furniture online with seamless shopping experience.",
        challenge:
          "Build scalable e-commerce platform with product management, payment processing, inventory tracking, and user accounts.",
        solution:
          "Developed with React, Node.js, MongoDB. Integrated Stripe for payments, implemented product filtering, created admin dashboard.",
        outcome:
          "Successfully launched store generating $45K+ monthly revenue with 1,200+ customers and strong retention rates.",
      },
      tools: ["React", "Node.js", "MongoDB", "Stripe"],
      technologies: ["React", "Node.js", "E-commerce", "Stripe"],
      liveUrl: "https://ergocomfort-store.com",
      githubUrl: "https://github.com/rahul/ergocomfort",
      featured: true,
      order: 6,
      tags: ["E-commerce", "Furniture", "Full-Stack", "SaaS"],
    },
  ] as Project[],

  // Project Categories
  categories: [
    {
      id: "all",
      name: "All Projects",
      description: "View all projects",
      count: 6,
    },
    {
      id: "graphic-design",
      name: "Graphic Design",
      description: "Design and branding work",
      count: 2,
    },
    {
      id: "web-design",
      name: "Web Design",
      description: "User interface and user experience design",
      count: 1,
    },
    {
      id: "web-development",
      name: "Web Development",
      description: "Website and application development",
      count: 2,
    },
    {
      id: "digital-marketing",
      name: "Digital Marketing",
      description: "Marketing campaigns and strategies",
      count: 1,
    },
  ],

  // Display Settings
  display: {
    layout: "grid", // "grid" | "masonry" | "list"
    itemsPerRow: 3,
    showFilters: true,
    showCategory: true,
    showClient: true,
    expandableCards: true,
    sortBy: "date", // "date" | "featured" | "custom"
  },
} as const;

export type ProjectsConfig = typeof projectsConfig;

export type ProjectCategory = (typeof projectsConfig.categories)[number]["name"];

export type MediaItem =
  | {
      type: "youtube";
      id: string;
      title?: string;
    }
  | {
      type: "video";
      id: string;
      src: string;
      poster?: string;
      title?: string;
    }
  | {
      type: "image";
      id: string;
      src: string;
      alt?: string;
      title?: string;
    };

const parseYoutubeId = (url: string) => {
  const parts = url.split("/");
  return parts[parts.length - 1].split("?")[0];
};

export type Project = RawProject & {
  slug: string;
  excerpt: string;
  overview?: string;
  challenge?: string;
  solution?: string;
  results: ResultMetric[];
  media: MediaItem[];
  technologies: string[];
};

export const projects = projectsConfig.projects.map((project) => {
  const images = project.images.map((image) => ({
    type: "image" as const,
    id: image.id,
    src: image.src,
    alt: image.alt,
    title: image.title,
  }));

  const videos = (project.videos ?? []).map((video) => ({
    type: "video" as const,
    id: video.id,
    src: video.url,
    poster: video.thumbnail,
    title: video.title,
  }));

  const youtube = (project.youtubeEmbeds ?? []).map((url, index) => ({
    type: "youtube" as const,
    id: parseYoutubeId(url),
    title: `Video ${index + 1}`,
  }));

  return {
    ...project,
    slug: project.id,
    excerpt: project.shortDescription || project.fullDescription || "",
    overview: project.caseStudy?.overview,
    challenge: project.caseStudy?.challenge,
    solution: project.caseStudy?.solution,
    results: project.results?.metrics ?? [],
    media: [...images, ...videos, ...youtube],
    technologies: project.technologies ?? [],
  } as Project;
}) as Project[];

export const projectCategories = projectsConfig.categories.map((category) => category.name) as ProjectCategory[];

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug || project.id === slug);
}

export function getProjectsByCategory(category: string) {
  return category === "All" ? projects : projects.filter((project) => project.category === category);
}
