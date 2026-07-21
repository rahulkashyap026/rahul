"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

import { educationConfig } from "@/config/education.config";

export function Education() {
  return (
    <section id="education" className="education-section">
      <div className="container">

        {/* ========================= */}
        {/* HEADER */}
        {/* ========================= */}

        <div className="education-header">

          <span className="education-badge">
            {educationConfig.badge}
          </span>

          <h2 className="education-title">
            {educationConfig.title}
          </h2>

          <p className="education-subtitle">
            {educationConfig.subtitle}
          </p>

        </div>

        {/* ========================= */}
        {/* TIMELINE */}
        {/* ========================= */}

        <div className="education-timeline">

          {educationConfig.education.map((item, index) => (

            <motion.div
              key={index}
              className="education-item"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .15,
              }}
            >

              {/* LEFT */}

              <div className="education-left">

                <div
                  className="education-dot"
                  style={{
                    background: item.color,
                  }}
                >
                  <GraduationCap size={26} />
                </div>

                {index !== educationConfig.education.length - 1 && (
                  <div className="education-line"></div>
                )}

              </div>

              {/* CARD */}

              <div className="education-card">

                {/* TOP */}

                <div className="education-top">

                  

                  <div className="education-details">

                    <h3>{item.degree}</h3>

                    <h4>{item.institution}</h4>

                    <span
                      className={`status ${
                        item.status === "Completed"
                          ? "completed"
                          : "pursuing"
                      }`}
                    >
                      {item.status}
                    </span>

                  </div>

                </div>

                {/* INFO */}

                <div className="education-info">

                  <span>
                    <Calendar size={16} />
                    {item.duration}
                  </span>

                  <span>
                    <MapPin size={16} />
                    {item.location}
                  </span>

                </div>

                {/* DESCRIPTION */}

                <p className="education-description">
                  {item.description}
                </p>

                {/* SUBJECTS */}

                {item.subjects && (

                  <div className="subjects">

                    <h5>

                      <BookOpen size={18} />

                      Subjects Covered

                    </h5>

                    <div className="subjects-grid">

                      {item.subjects.map((subject, i) => (

                        <div
                          key={i}
                          className="subject-item"
                        >

                          <CheckCircle2
                            size={16}
                            color={item.color}
                          />

                          <span>{subject}</span>

                        </div>

                      ))}

                    </div>

                  </div>

                )}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}