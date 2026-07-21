"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { contactConfig, socialConfig } from "@/config";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/shared/icon";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const subject = encodeURIComponent(`New inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setStatus("sent"), 800);
  };

  const details = [
    { icon: Mail, label: "Email", value: contactConfig.email, href: `mailto:${contactConfig.email}` },
    { icon: Phone, label: "Phone", value: contactConfig.phone, href: `tel:${contactConfig.phoneRaw}` },
    { icon: MapPin, label: "Location", value: contactConfig.location, href: contactConfig.mapLink },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <SectionHeading heading="Contact" title={contactConfig.ctaHeading} subtitle={contactConfig.ctaSubtext} />

        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {details.map((d) => (
              <a
                key={d.label}
                href={d.href}
                target={d.label === "Location" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-card"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#7C5CFC] to-[#3B82F6] text-white">
                  <d.icon className="size-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{d.label}</p>
                  <p className="font-medium">{d.value}</p>
                </div>
              </a>
            ))}

            <div className="flex gap-3 pt-2">
              {socialConfig.items.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="flex size-12 items-center justify-center rounded-2xl border border-border transition hover:border-primary/50 hover:bg-muted"
                >
                  <Icon name={s.icon} className="size-5" />
                </a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">{contactConfig.responseTime}</p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-border bg-card p-6 md:p-8"
          >
            <div className="grid gap-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary"
                  placeholder="Tell me about your project..."
                />
              </div>
              <Button type="submit" size="lg" disabled={status === "sending"}>
                {status === "sending" ? "Opening..." : status === "sent" ? "Message Ready!" : "Send Message"}
                <Send className="ml-1 size-4" />
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}