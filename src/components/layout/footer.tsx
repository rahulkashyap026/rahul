"use client";
import Link from "next/link";
import { personalConfig, contactConfig, socialConfig, navigationConfig } from "@/config";
import { Icon } from "@/components/shared/icon";
import { motion } from "framer-motion";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { fadeUp } from "@/lib/animations";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="font-display text-xl font-bold">
              <span className="gradient-text">{personalConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              {personalConfig.tagline}
            </p>
          </div>

          

          <div>
            <h4 className="font-semibold">Get in touch</h4>
            <p className="mt-4 text-sm text-muted-foreground">{contactConfig.email}</p>
            <p className="text-sm text-muted-foreground">{contactConfig.phone}</p>
            <p className="text-sm text-muted-foreground">{contactConfig.location}</p>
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
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>© {year} {personalConfig.name}. All rights reserved.</p>
          <p>Designed & built with Next.js, Tailwind & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}