"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/config";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group relative block overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-500 hover:shadow-premium"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width:768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80" />
          <Badge className="absolute left-4 top-4 border-white/20 bg-black/40 text-white backdrop-blur-md">
            {project.category}
          </Badge>
          <div className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="size-5" />
          </div>
        </div>

        <div className="p-6">
          <p className="text-sm text-muted-foreground">{project.client}</p>
          <h3 className="mt-1 font-display text-xl font-semibold leading-snug transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {project.excerpt}
          </p>

          <div className="mt-4 flex flex-wrap gap-4 border-t border-border pt-4">
            {project.results.slice(0, 3).map((r) => (
              <div key={r.label}>
                <p className="gradient-text font-display text-lg font-bold">{r.value}</p>
                <p className="text-xs text-muted-foreground">{r.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}