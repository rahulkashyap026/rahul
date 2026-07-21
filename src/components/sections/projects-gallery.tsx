"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, projectCategories, type ProjectCategory } from "@/config";
import { ProjectCard } from "@/components/shared/project-card";
import { cn } from "@/lib/utils";

export function ProjectsGallery() {
  const [active, setActive] = useState<ProjectCategory>("All Projects");

  const filtered =
    active === "All Projects" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="section-padding pt-0">
      <div className="container">
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full border border-border bg-muted px-4 py-1 text-sm font-medium text-primary">
            Portfolio
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl lg:text-6xl">
            Work & <span className="gradient-text">Case Studies</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            A collection of digital marketing, design & development projects with
            measurable impact.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                active === cat
                  ? "bg-gradient-to-r from-[#7C5CFC] to-[#3B82F6] text-white shadow-glow"
                  : "border border-border bg-card hover:bg-muted"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-muted-foreground">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}