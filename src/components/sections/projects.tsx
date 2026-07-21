"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/config";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/shared/project-card";
import { Button } from "@/components/ui/button";

export function Projects() {
  const featured = getFeaturedProjects();

  return (
    <section id="projects" className="section-padding bg-card/30">
      <div className="container">
        <SectionHeading
          heading="Selected Work"
          title="Case studies that drive results"
          subtitle="Real projects, real numbers. Explore how I've helped brands grow."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/projects" className="group">
              View All Case Studies
              <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}