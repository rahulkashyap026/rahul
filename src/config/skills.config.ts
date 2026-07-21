/**
 * SKILLS CONFIGURATION
 */


export interface MainSkill {
  title: string;
  percent: number;
  color: string;
  icon: string;
}

export interface ToolSkill {
  title: string;
  percent: number;
  color: string;
  icon: string;
}

export interface ToolCategory {
  title: string;
  items: ToolSkill[];
}

export const skillsConfig = {
  id: "skills",

  badge: "My Skills",

  title: "Tools & Technologies",

  subtitle:
    "Digital Marketing • Graphic Design • Frontend Development",

  /* ===========================
      TOP HORIZONTAL SKILLS
  =========================== */

  mainSkills: [
    {
      title: "Digital Marketer",
      percent: 95,
      color: "#FF8B00",
      icon: "/images/tools/digital-marketing.png",
    },
    {
      title: "Graphic Designer",
      percent: 90,
      color: "#BE78FF",
      icon: "/images/tools/graphic-designer.png",
    },
    {
      title: "Frontend Developer",
      percent: 88,
      color: "#15A2FF",
      icon: "/images/tools/frontend.png",
    },
    {
      title: "WordPress Developer",
      percent: 85,
      color: "#00579C",
      icon: "/images/tools/wordpress.png",
    },
  ] as MainSkill[],

  /* ===========================
      TOOLS SECTION
  =========================== */

  categories: [

    /* DIGITAL MARKETING */

    {
      title: "Digital Marketing Tools",

      items: [

        {
          title: "SEO",
          percent: 90,
          color: "#590492",
          icon: "/images/tools/seo.png",
        },

        {
          title: "Meta Ads",
          percent: 88,
          color: "#0081FB",
          icon: "/images/tools/meta.png",
        },

        {
          title: "Google Ads",
          percent: 85,
          color: "#0ac037",
          icon: "/images/tools/google-ads.png",
        },

        {
          title: "GMB Optimization",
          percent: 85,
          color: "#256aeb",
          icon: "/images/tools/gmb.png",
        },

        {
          title: "Social Media Management",
          percent: 90,
          color: "#2563eb",
          icon: "/images/tools/social-media.png",
        },

       

        {
          title: "Google Search Console",
          percent: 85,
          color: "#deeb25",
          icon: "/images/tools/search-console.png",
        },

       

        {
          title: "Email Marketing",
          percent: 84,
          color: "#f09711",
          icon: "/images/tools/email.png",
        },

        {
          title: "Lead Generation",
          percent: 86,
          color: "#eb2525",
          icon: "/images/tools/lead.png",
        },

        
      ],
    },

    /* GRAPHIC DESIGN */

    {
      title: "Graphic Design Tools",

      items: [

        {
          title: "Canva",
          percent: 95,
          color: "#7D2AE7",
          icon: "/images/tools/canva.png",
        },

        {
          title: "Adobe Photoshop",
          percent: 90,
          color: "#2f8dda",
          icon: "/images/tools/photoshop.png",
        },

        {
          title: "Adobe Illustrator",
          percent: 85,
          color: "#ff6b00",
          icon: "/images/tools/illustrator.png",
        },

        
      ],
    },

    /* DEVELOPMENT */

    {
      title: "Coding & Development Tools",

      items: [

        {
          title: "HTML / CSS / JS",
          percent: 92,
          color: "#F16529",
          icon: "/images/tools/html.png",
        },

        {
          title: "React JS",
          percent: 88,
          color: "#61dbfb",
          icon: "/images/tools/react.png",
        },

       
        {
          title: "WordPress",
          percent: 85,
          color: "#21759b",
          icon: "/images/tools/wordpress.png",
        },

       

       
      ],
    },

  ] as ToolCategory[],
};

export type SkillsConfig = typeof skillsConfig;