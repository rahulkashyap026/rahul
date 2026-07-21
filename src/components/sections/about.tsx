"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Download,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  Linkedin,
  Instagram,
  MessageCircle
} from "lucide-react";

import { aboutConfig } from "@/config";
import {
  fadeUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
} from "@/lib/animations";

export function About() {
  return (
    <section
      id={aboutConfig.id}
      className="relative overflow-hidden py-24 lg:py-32"
    >
      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />

      <div className="about-circle one" />

      <div className="about-circle two" />

      <div className="container relative z-10">

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid items-center gap-20 lg:grid-cols-2"
        >          {/* LEFT CONTENT */}

          <motion.div variants={slideInLeft}>

            <motion.span
              variants={fadeUp}
              className="about-badge"
            >
              {aboutConfig.badge}
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-7 text-5xl font-black leading-tight text-slate-900 dark:text-white lg:text-6xl"
            >
              {aboutConfig.heading}

              <br />

              <span className="gradient-text">
                {aboutConfig.title}
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300"
            >
              {aboutConfig.description}
            </motion.p>

            {/* <motion.div
              variants={fadeUp}
              className="mt-10 grid gap-4 sm:grid-cols-2"
            >
              {aboutConfig.skills.map((skill) => (
                <div
                  key={skill}
                  className="about-card flex items-center gap-3 p-4"
                >
                  <CheckCircle2
                    size={20}
                    className="text-blue-600"
                  />

                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {skill}
                  </span>
                </div>
              ))}
            </motion.div>            ================= CONTACT INFO ================= */}

            <motion.div
              variants={fadeUp}
              className="mt-10 grid gap-4 sm:grid-cols-2"
            >
              {/* Location */}

              <div className="about-contact-card flex items-center gap-4 rounded-2xl p-5">

                <div className="about-icon">
                  <MapPin size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {aboutConfig.contact.location.title}
                  </h4>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {aboutConfig.contact.location.subtitle}
                  </p>
                </div>

              </div>

              {/* Phone */}

              <div className="about-contact-card flex items-center gap-4 rounded-2xl p-5">

                <div className="about-icon">
                  <Phone size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {aboutConfig.contact.phone.title}
                  </h4>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {aboutConfig.contact.phone.subtitle}
                  </p>
                </div>

              </div>

              {/* Email */}

              <div className="about-contact-card flex items-center gap-4 rounded-2xl p-5 sm:col-span-2">

                <div className="about-icon">
                  <Mail size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {aboutConfig.contact.email.title}
                  </h4>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {aboutConfig.contact.email.subtitle}
                  </p>
                </div>

              </div>

            </motion.div>

            {/* ================= BUTTONS ================= */}

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-5"
            >
              <Link
                href={aboutConfig.buttons.primary.href}
                className="about-button inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 font-semibold text-white shadow-xl"
              >
                <Download size={20} />

                {aboutConfig.buttons.primary.label}
              </Link>

              <Link
                href={aboutConfig.buttons.secondary.href}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition-all duration-300 hover:border-blue-600 hover:text-blue-600 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {aboutConfig.buttons.secondary.label}

                <ArrowRight size={18} />
              </Link>
            </motion.div>

          </motion.div>

          {/* RIGHT SIDE START */}
          <motion.div
            variants={slideInRight}
            className="relative"
          >{/* ================= RIGHT IMAGE ================= */}

<div className="relative mx-auto w-full max-w-[520px]">

  {/* Blue Background Glow */}

  <div className="absolute -left-14 top-10 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

  <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px]" />

  {/* Main Image */}

  
  <div className="about-image">

  <Image
    src={aboutConfig.image}
    alt="Rahul Kashyap"
    width={550}
    height={700}
    className="rounded-[28px] object-cover"
  />

  <img
    src="/images/signature4.png"
    alt="Signature"
    className="signature"
  />

</div>
  

  {/* ================= EXPERIENCE CARD ================= */}

  <motion.div
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: .7 }}
    viewport={{ once: false }}
    className="about-card absolute -left-114 top-8 w-56 rounded-3xl p-6 -z-10"
  >

    <p className="text-sm font-semibold uppercase tracking-[3px] text-blue-600">
      Experience
    </p>

    <h3 className="mt-2 text-5xl font-black gradient-text">
      {aboutConfig.floatingCards.experience.value}
    </h3>

    <p className="mt-2 text-sm text-slate-500">
      {aboutConfig.floatingCards.experience.label}
    </p>

  </motion.div>

  {/* ================= PROJECT CARD ================= */}

  <motion.div
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: .7, delay: .2 }}
    viewport={{ once: true }}
    className="about-card absolute -right-10 top-56 w-60 rounded-3xl p-6 -z-10"
  >

    <p className="text-sm font-semibold uppercase tracking-[3px] text-blue-600">
      Projects
    </p>

    <h3 className="mt-2 text-5xl font-black gradient-text">
      {aboutConfig.floatingCards.projects.value}
    </h3>

    <p className="mt-2 text-sm text-slate-500">
      {aboutConfig.floatingCards.projects.label}
    </p>

  </motion.div>

  {/* ================= CLIENT CARD ================= */}

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: .7, delay: .4 }}
    viewport={{ once: true }}
    className="about-card absolute bottom-10 left-8 w-64 rounded-3xl p-6 -z-10"
  >

    <p className="text-sm font-semibold uppercase tracking-[3px] text-blue-600">
      Client Satisfaction
    </p>

    <h3 className="mt-2 text-5xl font-black gradient-text">
      {aboutConfig.floatingCards.satisfaction.value}
    </h3>

    <p className="mt-2 text-sm text-slate-500">
      {aboutConfig.floatingCards.satisfaction.label}
    </p>

  </motion.div>

</div>

</motion.div>

</motion.div>

</div>

</section>);
}