"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, TrendingUp, TrendingDown } from "lucide-react";
import type { Project } from "@/config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MediaPlayer } from "@/components/shared/media-player";
import { cn } from "@/lib/utils";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="pt-28 md:pt-36">
      <div className="container">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to all work
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-8"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="border-primary/30 text-primary">{project.category}</Badge>
            <span className="text-sm text-muted-foreground">Client: {project.client}</span>
          </div>

          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{project.excerpt}</p>

          {project.liveUrl && (
            <Button asChild className="mt-6">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit Live Project <ExternalLink className="ml-1 size-4" />
              </a>
            </Button>
          )}
        </motion.div>

        {/* Results Dashboard */}
        <div className="mt-14 grid gap-4 rounded-3xl border border-border bg-card p-6 sm:grid-cols-3 md:p-8">
          {project.results.map((r) => (
            <div key={r.label} className="text-center">
              <div className="flex items-center justify-center gap-2">
                <p className="gradient-text font-display text-3xl font-bold md:text-4xl">
                  {r.value}
                </p>
                {r.trend === "up" && <TrendingUp className="size-5 text-emerald-500" />}
                {r.trend === "down" && <TrendingDown className="size-5 text-emerald-500" />}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{r.label}</p>
            </div>
          ))}
        </div>

        {/* Case study text */}
        <div className="mt-16 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-10">
              <div>
                <h2 className="font-display text-2xl font-semibold">Overview</h2>
                <p className="mt-3 text-muted-foreground">{project.overview}</p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold">The Challenge</h2>
                <p className="mt-3 text-muted-foreground">{project.challenge}</p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold">The Solution</h2>
                <p className="mt-3 text-muted-foreground">{project.solution}</p>
              </div>
            </div>
          </div>

          <aside>
            <div className="sticky top-28 rounded-3xl border border-border bg-card p-6">
              <h3 className="font-display font-semibold">Technologies</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className={cn(
                      "rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium"
                    )}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-border pt-6">
                <p className="text-sm text-muted-foreground">Client</p>
                <p className="font-medium">{project.client}</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Media gallery */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-semibold">Gallery & Results</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {project.media.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={cn(item.type === "youtube" && "md:col-span-2")}
              >
                <MediaPlayer item={item} />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="my-20 rounded-3xl border border-border bg-gradient-to-r from-[#7C5CFC]/10 to-[#3B82F6]/10 p-8 text-center md:p-12">
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            Want results like these?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Let&apos;s discuss how I can help grow your business.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/#contact">Start a Project</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}