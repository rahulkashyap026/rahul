"use client";

import { motion } from "framer-motion";
import {  CalendarDays, MapPin, CheckCircle2, Megaphone } from "lucide-react";
import { experienceConfig } from "@/config/experience.config";

export function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">

        {/* Heading */}

        <div className="experience-header">

          <span className="experience-badge">
            {experienceConfig.badge}
          </span>

          <h2 className="experience-title">
            {experienceConfig.title}
          </h2>

          <p className="experience-subtitle">
            {experienceConfig.subtitle}
          </p>

        </div>

        {/* Timeline */}

        <div className="timeline">

          {experienceConfig.experiences.map((item, index) => (

            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .15,
              }}
            >

              {/* Timeline Line */}

              <div className="timeline-left">

                <div
                  className="timeline-dot"
                  style={{
                    background: item.color,
                  }}
                >
                  <Megaphone size={30} />
                </div>

                {index !== experienceConfig.experiences.length - 1 && (
                  <div className="timeline-line"></div>
                )}

              </div>

              {/* Card */}

              <motion.div
                whileHover={{
                  y: -8,
                }}
                className="experience-card"
              >

                <div className="experience-top">

                  <div>

                    <h3 className="company-name">
                      {item.company}
                    </h3>

                    <h4 className="job-title">
                      {item.position}
                    </h4>

                  </div>

                </div>

                <div className="experience-info">

                  <span>

                    <CalendarDays size={16} />

                    {item.duration}

                  </span>

                  <span>

                    <MapPin size={16} />

                    {item.location}

                  </span>

                </div>

                <p className="experience-description">
                  {item.description}
                </p>

                <div className="experience-list">

                  {item.responsibilities.map((work, i) => (

                    <div
                      key={i}
                      className="experience-point"
                    >

                      <CheckCircle2
                        size={18}
                        color={item.color}
                      />

                      <span>{work}</span>

                    </div>

                  ))}

                </div>

              </motion.div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}