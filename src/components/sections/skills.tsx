"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { skillsConfig } from "@/config/skills.config";

export function Skills() {
  return (
    <section
  id={skillsConfig.id}
  className="  bg-background text-foreground transition-colors duration-300 "
>

      <div className="container">

        {/* ===================== */}
        {/* MY SKILLS */}
        {/* ===================== */}

        <span className="skills-badge">
          {skillsConfig.badge}
        </span>

        <h2 className="skills-heading text-slate-900 dark:text-white">
          My <span>Skills</span>
        </h2>

        <div className="main-skills">

          {skillsConfig.mainSkills.map((skill, index) => (

            <motion.div
              key={index}
              className="main-skill-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .6, delay: index * .1 }}
              viewport={{ once: true }}
            >

              <div className="main-skill-left">

                <div className="main-icon">

                  <Image
                    src={skill.icon}
                    alt={skill.title}
                    width={42}
                    height={42}
                  />

                </div>

                <h4 className="text-slate-900 dark:text-white">
  {skill.title}
</h4>

              </div>

              <div className="main-progress">

                <motion.div
                  className="main-progress-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percent}%` }}
                  transition={{ duration: 1.2 }}
                  viewport={{ once: true }}
                  style={{
                    background: skill.color,
                  }}
                />

              </div>

            </motion.div>

          ))}

        </div>

        {/* ===================== */}
        {/* TOOLS */}
        {/* ===================== */}

        <h2 className="tools-heading text-slate-900 dark:text-white">
          Tools & <span>Technologies</span>
        </h2>

        {skillsConfig.categories.map((category, categoryIndex) => (

          <div
            key={categoryIndex}
            className="tool-category"
          >

            <h3 className="category-title text-slate-900 dark:text-white">

              <span className="dot"></span>

              {category.title}

            </h3>

            <div className="tools-grid">

              {category.items.map((tool, index) => (

                <motion.div
                  key={index}
                  className="tool-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: .5,
                    delay: index * .05,
                  }}
                  viewport={{ once: true }}
                >

                  <div className="tool-top">

                    <div className="tool-left">

                      <Image
                        src={tool.icon}
                        alt={tool.title}
                        width={42}
                        height={42}
                      />

                      <h4 className="text-slate-900 dark:text-white">
  {tool.title}
</h4>

                    </div>

                    <span>
                      {tool.percent}%
                    </span>

                  </div>

                  <div className="progress-bar">

                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${tool.percent}%`,
                      }}
                      transition={{
                        duration: 1,
                      }}
                      viewport={{ once: true }}
                      style={{
                        background: tool.color,
                      }}
                    />

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}