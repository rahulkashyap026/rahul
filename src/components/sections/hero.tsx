"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Sparkles,
  ChevronDown,
} from "lucide-react";

import {
  heroConfig,
  personalConfig,
  assetsConfig,
} from "@/config";

import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { fadeUp, staggerContainer } from "@/lib/animations";
import {
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

<div className="hero-social">
  <a
    href="https://linkedin.com/in/your-link"
    target="_blank"
    rel="noreferrer"
    className="social-btn linkedin"
  >
    <FaLinkedinIn />
  </a>

  <a
    href="https://instagram.com/your-link"
    target="_blank"
    rel="noreferrer"
    className="social-btn instagram"
  >
    <FaInstagram />
  </a>

  <a
    href="https://wa.me/919999999999"
    target="_blank"
    rel="noreferrer"
    className="social-btn whatsapp"
  >
    <FaWhatsapp />
  </a>
</div>

export function Hero() {
  return (
    <section
      id={heroConfig.id}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 md:pt-24"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-30 bg-background" />

      <div className="absolute inset-0 -z-20 bg-mesh-gradient opacity-60" />

      <div className="absolute inset-0 -z-10 bg-grain opacity-[0.04]" />

      {/* Blur Effects */}

      <div className="absolute -left-40 top-24 -z-10 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />

      <div className="absolute -right-40 bottom-10 -z-10 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[120px]" />

      <div className="container grid items-center gap-16 lg:grid-cols-2">

        {/* ================= LEFT CONTENT ================= */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-20"
        >

          {/* Badge */}

          <motion.div variants={fadeUp}>

            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2 text-sm shadow-card backdrop-blur-md">

              <Sparkles className="h-4 w-4 text-primary" />

              {heroConfig.badge}

            </span>

          </motion.div>

          {/* Heading */}

          <motion.h1
            variants={fadeUp}
            className="mt-8 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
          >
            {heroConfig.headingLine1}

            <br />

            <span className="gradient-text">
              {heroConfig.headingLine2}
            </span>

          </motion.h1>

          {/* Sub Heading */}

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-xl font-medium text-muted-foreground"
          >
            {heroConfig.subheading}
          </motion.p>

          {/* Description */}

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-2xl leading-8 text-muted-foreground/90"
          >
            {heroConfig.description}
          </motion.p>

          {/* Highlights */}

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-3"
          >
            {heroConfig.content.highlights.map((item) => (
              <div
                key={item.text}
                className="rounded-full border border-border bg-card px-4 py-2 shadow-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg"
              >
                <span className="mr-2">
                  {item.icon}
                </span>

                <span className="text-sm">
                  {item.text}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTA */}

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-4"
          >

            <Button asChild size="lg">

              <Link
                href={heroConfig.cta.primary.href}
                className="group"
              >

                {heroConfig.cta.primary.label}

                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

              </Link>

            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
            >

              <Link
                href={heroConfig.cta.secondary.href}
              >

                <Download className="mr-2 h-4 w-4" />

                {heroConfig.cta.secondary.label}

              </Link>

            </Button>
            

          </motion.div>
          <motion.div
  variants={fadeUp}
  className="mt-10 flex items-center gap-4"
>
  <span className="text-sm font-medium text-muted-foreground">
    Connect with me
  </span>

  <div className="flex items-center gap-3">

    {/* LinkedIn */}
    <Link
      href="https://www.linkedin.com/in/rahul-kashyap-67666030a/"
      target="_blank"
      className="hero-social"
    >
    <FaLinkedinIn size={22} />
    </Link>

    {/* Instagram */}
    <Link
      href="http://instagram.com/official.rahulk024/"
      target="_blank"
      className="hero-social"
    >
     <FaInstagram size={22} />
    </Link>

    {/* WhatsApp */}
    <Link
      href="https://wa.me/918400364101"
      target="_blank"
      className="hero-social"
    >
      <FaWhatsapp size={22} />
    </Link>

  </div>
</motion.div>


                    {/* Metrics */}

          <motion.div
            variants={fadeUp}
            className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {/* {heroConfig.metrics.map((metric) => (
              <div
                key={metric.id}
                className="group"
              >
                <AnimatedCounter
                  value={metric.value}
                  prefix={metric.prefix ?? ""}
                  suffix={metric.suffix ?? ""}
                  className="gradient-text font-display text-3xl font-bold md:text-4xl"
                />

                <p className="mt-2 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                  {metric.label}
                </p>
              </div>
            ))} */}
          </motion.div>

        </motion.div>

        {/* ================= RIGHT SIDE ================= */}

        <motion.div
          initial={{
            opacity: 0,
            x: 60,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.9,
            delay: 0.4,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative hidden lg:flex items-center justify-center"
        >

          {/* Background Ring */}

          <div className="absolute h-[620px] w-[620px] rounded-full border border-primary/10" />

          <div className="absolute h-[520px] w-[520px] rounded-full border border-primary/10" />

          <div className="absolute h-[420px] w-[420px] rounded-full border border-primary/10" />

          {/* Main Image */}

          <div className="relative z-10">

            <div className="glass-card animate-float rounded-[36px] p-3 shadow-premium">

              <div className="relative overflow-hidden rounded-[30px]">

                <Image
                  src={heroConfig.visual.image.src}
                  alt={heroConfig.visual.image.alt}
                  width={heroConfig.visual.image.width}
                  height={heroConfig.visual.image.height}
                  priority
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-105"
                />

              </div>

            </div>

          </div>

          {/* Floating Card 1 */}

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="glass-card absolute -left-112 top-20 rounded-3xl p-5 shadow-premium"
          >

            <p className="text-xs uppercase tracking-widest text-muted-foreground">

              Experience

            </p>

            <h3 className="mt-2 text-3xl font-bold gradient-text">

              {heroConfig.metrics[2].value}
              {heroConfig.metrics[2].suffix}

            </h3>

            <p className="mt-1 text-sm text-muted-foreground">

              Digital Marketing

            </p>

          </motion.div>

          {/* Floating Card 2 */}

          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="glass-card absolute -right-110 top-10 rounded-3xl p-5 shadow-premium"
          >

            <p className="text-xs uppercase tracking-widest text-muted-foreground">

              Projects

            </p>

            <h3 className="mt-2 text-3xl font-bold gradient-text">

              {heroConfig.metrics[0].prefix}
              {heroConfig.metrics[0].value}

            </h3>

            <p className="mt-1 text-sm text-muted-foreground">

              Completed

            </p>

          </motion.div>

          {/* Floating Card 3 */}

          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
            }}
            className="glass-card absolute -bottom-80 left-110 rounded-3xl p-5 shadow-premium"
          >

            <p className="text-xs uppercase tracking-widest text-muted-foreground">

              Clients

            </p>

            <h3 className="mt-2 text-3xl font-bold gradient-text">

              {heroConfig.metrics[1].prefix}
              {heroConfig.metrics[1].value}

            </h3>

            <p className="mt-1 text-sm text-muted-foreground">

              Happy Clients

            </p>

          </motion.div>

          {/* Floating Card 4 */}

          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="glass-card absolute bottom-4 -right-6 rounded-3xl p-5 shadow-premium z-30"
          >

            <p className="text-xs uppercase tracking-widest text-muted-foreground">

              Available

            </p>

            <h3 className="mt-2 text-2xl font-bold text-emerald-400">

              ● Open

            </h3>

            <p className="mt-1 text-sm text-muted-foreground">

              Freelance & Full Time

            </p>

          </motion.div>

        </motion.div>
                {/* Scroll Indicator */}

        {heroConfig.scrollIndicator.enabled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1.8,
              duration: 0.8,
            }}
            className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 lg:flex flex-col items-center"
          >
            <span className="mb-3 text-xs uppercase tracking-[0.35em] text-muted-foreground">
              {heroConfig.scrollIndicator.label}
            </span>

            <motion.div
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
              }}
              className="flex h-12 w-7 items-start justify-center rounded-full border border-border p-1"
            >
              <motion.div
                animate={{
                  y: [0, 18, 0],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                }}
                className="h-2 w-2 rounded-full bg-primary"
              />
            </motion.div>
          </motion.div>
        )}

        {/* Decorative Gradient */}

        <div className="pointer-events-none absolute left-0 right-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/60 to-transparent" />

      </div>
    </section>
  );
}

export default Hero;