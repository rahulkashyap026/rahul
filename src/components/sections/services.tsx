"use client";

import { motion } from "framer-motion";
import { servicesConfig } from "@/config/services.config";
import { Icon } from "@/components/shared/icon";

export function Services() {
  return (
    <section
      id={servicesConfig.id}
      className="services-section bg-white dark:bg-slate-950 transition-colors duration-300"
    >
      <div className="container">

        {/* Badge */}

        <motion.span
          className="services-badge"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .5 }}
          viewport={{ once: true }}
        >
          {servicesConfig.badge}
        </motion.span>

        {/* Heading */}

        <motion.h2
          className="services-heading text-slate-900 dark:text-white"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
        >
          {servicesConfig.title.split(" ")[0]}{" "}
          <span>{servicesConfig.title.split(" ").slice(1).join(" ")}</span>
        </motion.h2>

        <motion.p
          className="services-subtitle text-slate-600 dark:text-slate-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
        >
          {servicesConfig.subtitle}
        </motion.p>

        {/* Grid */}

        <div className="services-grid">

          {servicesConfig.services.map((service, index) => (

            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .55,
                delay: index * .08
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8
              }}
            >

              {/* Glow */}

              <div
                className="service-glow"
                style={{
                  background: service.color
                }}
              />

              {/* Icon */}

              <div
                className="service-icon"
                style={{
                  background: `${service.color}15`,
                  borderColor: `${service.color}50`
                }}
              >
                <Icon
                  name={service.icon}
                  size={30}
                  style={{
                    color: service.color
                  }}
                />
              </div>

              {/* Title */}

              <h3 className="service-title text-slate-900 dark:text-white">
                {service.title}
              </h3>

              {/* Description */}

              <p className="service-description text-slate-600 dark:text-slate-400">
                {service.description}
              </p>              {/* Button */}

              <motion.a
  href={`https://wa.me/918400364101?text=${encodeURIComponent(
`Hello Rahul,

I visited your portfolio and I'm interested in your "${service.title}" service.

Please share:
• Pricing
• Timeline
• Portfolio
• Process

Looking forward to hearing from you.`
  )}`}
  target="_blank"
  rel="noopener noreferrer"
  className="service-btn"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  style={{
    borderColor: service.color,
    color: service.color,
  }}
>
  Get Started
</motion.a>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}