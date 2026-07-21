import type { Metadata } from "next";
import { ProjectsGallery } from "@/components/sections/projects-gallery";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore Rahul Kashyap's portfolio of digital marketing case studies — SEO, Meta Ads, Google Ads, design, and web development results.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 md:pt-36">
      <ProjectsGallery />
    </div>
  );
}