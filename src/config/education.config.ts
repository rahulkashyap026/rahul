/**
 * ==========================================
 * EDUCATION CONFIGURATION
 * ==========================================
 */

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  status: "Completed" | "Pursuing";
  description: string;
  logo: string;
  color: string;
  subjects?: string[];
}

export const educationConfig = {
  badge: "Education",

  title: "Academic Journey",

  subtitle:
    "My educational background and professional learning journey.",

  education: [
    {
      degree: "Bachelor of Computer Application (B.C.A)",

      institution: "SJ College",

      location: "Kanpur Nagar",

      duration: "June 2025 - Present",

      status: "Pursuing",

      description:
        "Currently pursuing Bachelor of Arts while continuously improving professional and technical skills.",

     
      color: "#2563EB",

      subjects: [
        "General Studies",
        "Communication Skills",
        "Professional Development",
      ],
    },

    {
      degree: "ADCA (Advanced Diploma in Computer Applications)",

      institution: "AIM Computer Academy",

      location: "Kanpur Nagar",

      duration: "May 2024 - May 2025",

      status: "Completed",

      description:
        "Successfully completed Advanced Diploma in Computer Applications with practical knowledge of business software and reporting tools.",

     

      color: "#7C3AED",

      subjects: [
        "Advanced Excel",
        "MIS Reporting",
        "Tally Prime",
        "Power BI",
      ],
    },

    {
      degree: "Course on Computer Concepts (CCC)",

      institution: "NIELIT",

      location: "Kanpur Nagar",

      duration: "Nov 2022",

      status: "Completed",

      description:
        "Completed CCC certification covering computer fundamentals, internet, office applications and digital literacy.",

     

      color: "#16A34A",

      subjects: [
        "Computer Fundamentals",
        "MS Office",
        "Internet",
        "Digital Skills",
      ],
    },

    {
      degree: "Digital Marketing & Graphic Designing",

      institution: "Universal CodeBox",

      location: "Kanpur Nagar",

      duration: "Jun 2025 - April 2026",

      status: "Completed",

      description:
        "Professional training in Digital Marketing, Graphic Designing and Frontend Development with real-world practical projects.",

     

      color: "#F97316",

      subjects: [
        "SEO",
        "Google Ads",
        "Meta Ads",
        "Social Media Marketing",
        "Graphic Designing",
        "Canva",
        "Photoshop",
        "Illustrator",
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
      ],
    },
  ],
};