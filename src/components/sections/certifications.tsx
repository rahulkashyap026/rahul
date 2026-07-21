"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  BadgeCheck,
  Palette,
  Laptop,
  Monitor,
  Calendar,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

import { certificationsConfig } from "@/config/certifications.config";

/* =====================================
   ICON MAP
===================================== */

const iconMap = {
  BadgeCheck,
  Palette,
  Laptop,
  Monitor,
};

export function Certifications() {
  return (
    <section
      id={certificationsConfig.id}
      className="certifications-section"
    >
      <div className="container">

        {/* ========================= */}
        {/* HEADER */}
        {/* ========================= */}

        <div className="cert-header">

          <span className="cert-badge">
            {certificationsConfig.badge}
          </span>

          <h2 className="cert-title">
            My <span>Certifications</span>
          </h2>

          <p className="cert-subtitle">
            {certificationsConfig.subtitle}
          </p>

        </div>

        {/* ========================= */}
        {/* GRID */}
        {/* ========================= */}

        <div className="cert-grid">

          {certificationsConfig.certifications.map((item, index) => {

            const Icon =
              iconMap[item.icon as keyof typeof iconMap];

            return (

              <motion.div
                key={item.id}
                className="cert-card"
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: .6,
                  delay: index * .1,
                }}
              >

                {/* ICON */}

                <div
                  className="cert-icon"
                  style={{
                    background: `${item.color}15`,
                    color: item.color,
                  }}
                >
                  <Icon size={34} />
                </div>

                {/* TITLE */}

                <h3>{item.name}</h3>

                <h4>{item.issuer}</h4>

                {/* YEAR */}

                <div className="cert-year">

                  <Calendar size={16} />

                  <span>{item.year}</span>

                </div>

                {/* DESCRIPTION */}

                <p className="cert-description">
                  {item.description}
                </p>

                {/* SKILLS */}

                <div className="cert-skills">

                  {item.skills.map((skill, i) => (

                    <span
                      key={i}
                      className="skill-tag"
                    >
                      {skill}
                    </span>

                  ))}

                </div>

                {/* VERIFIED */}

                {item.verified && (

                  <div className="verified">

                    <CheckCircle2
                      size={18}
                      color="#22C55E"
                    />

                    <span>
                      Verified Certificate
                    </span>

                  </div>

                )}

                {/* BUTTON */}

                {item.url && (

                  <Link
                    href={item.url}
                    target="_blank"
                    className="cert-btn"
                  >

                    View Certificate

                    <ExternalLink size={18} />

                  </Link>

                )}

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}