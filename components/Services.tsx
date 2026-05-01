"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "@/components/Reveal";
import { Code2, Rocket, Globe, Wrench, Layers, Zap } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "End-to-End Development",
      desc: "From idea to live production — complete website development lifecycle handled.",
      icon: <Code2 className="w-6 h-6 text-violet-400" />,
    },
    {
      title: "Figma to Code",
      desc: "Pixel-perfect UI conversion into React / Next.js with clean architecture.",
      icon: <Layers className="w-6 h-6 text-cyan-400" />,
    },
    {
      title: "Landing Pages",
      desc: "High-converting landing pages designed for business growth and leads.",
      icon: <Globe className="w-6 h-6 text-emerald-400" />,
    },
    {
      title: "SEO & Performance",
      desc: "Optimized frontend for search engines, speed, and Core Web Vitals.",
      icon: <Zap className="w-6 h-6 text-yellow-400" />,
    },
    {
      title: "Deployment & Hosting",
      desc: "Domain setup, VPS hosting, SSL, DNS, and production deployment.",
      icon: <Rocket className="w-6 h-6 text-pink-400" />,
    },
    {
      title: "Maintenance & Revamp",
      desc: "Ongoing updates, performance improvements, and UI redesigns.",
      icon: <Wrench className="w-6 h-6 text-orange-400" />,
    },
  ];

  return (
    <Reveal>
      <section id="services" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="What I Offer"
            title="Complete web solutions from development to deployment"
            subtitle="Focused on delivering high-performance, scalable, and business-ready web applications."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ rotateX: 5, rotateY: -5, scale: 1.03 }}
                className="group relative"
              >
                {/* Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/20 to-cyan-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

                {/* Card */}
                <div className="relative h-full rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-6 shadow-[0_0_30px_rgba(139,92,246,0.15)]">

                  {/* Icon */}
                  <div className="mb-4">
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-white">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm text-white/70 leading-relaxed">
                    {service.desc}
                  </p>

                  {/* Bottom line */}
                  <div className="mt-6 h-[2px] w-0 bg-gradient-to-r from-violet-400 to-cyan-400 group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </Reveal>
  );
}