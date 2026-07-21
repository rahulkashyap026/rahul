"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  heading: string;
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeading({ heading, title, subtitle, className, centered = true }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={cn("mb-14", centered && "text-center mx-auto max-w-2xl", className)}
    >
      <span className="inline-block rounded-full border border-border bg-muted px-4 py-1 text-sm font-medium text-primary">
        {heading}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-muted-foreground md:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}