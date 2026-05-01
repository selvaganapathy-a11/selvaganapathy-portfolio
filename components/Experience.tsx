"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "@/components/Reveal";

export default function Experience() {
  const experience = [
    {
      company: "Black Coffee Brands",
      role: "Frontend / Full Stack Developer",
      period: "June 2025 – Present",
      points: [
        "Engineered high-performance web applications using React.js and Next.js",
        "Built SEO-first landing pages for better visibility and conversions",
        "Collaborated with design & marketing teams for business-driven UI",
        "Created scalable UI systems using Tailwind CSS",
        "Optimized performance with lazy loading & code splitting",
      ],
    },
    {
      company: "Vettri Technologies",
      role: "Website Developer",
      period: "June 2023 – May 2025",
      points: [
        "Developed responsive websites using WordPress, React.js, PHP",
        "Converted Figma/PSD designs into production-ready UI",
        "Maintained and updated live client websites",
        "Improved performance and cross-browser compatibility",
      ],
    },
  ];

  return (
    <Reveal>
      <section id="experience" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">

          <SectionHeading
            eyebrow="Experience"
            title="Building production-ready web applications with real business impact"
            subtitle="Focused on performance, scalability, and delivering reliable frontend systems."
          />

          {/* Timeline */}
          <div className="relative mt-12 border-l border-white/10 pl-6 sm:pl-10 space-y-12">

            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ rotateX: 4, rotateY: -4, scale: 1.02 }}
                className="group relative"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[11px] sm:-left-[15px] top-6 h-4 w-4 rounded-full border-4 border-violet-500 bg-[#05010d]" />

                {/* Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/20 to-cyan-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

                {/* Card */}
                <div className="relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-6 sm:p-8 shadow-[0_0_30px_rgba(139,92,246,0.15)]">

                  {/* Header */}
                  <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-violet-400">
                    {job.period}
                  </p>

                  <h3 className="mt-2 text-lg sm:text-xl md:text-2xl font-bold text-white">
                    {job.role}
                  </h3>

                  <p className="text-sm text-white/60 mt-1">
                    {job.company}
                  </p>

                  {/* Points */}
                  <ul className="mt-5 space-y-3 text-sm sm:text-base text-white/75">
                    {job.points.map((point) => (
                      <li key={point} className="leading-relaxed">
                        • {point}
                      </li>
                    ))}
                  </ul>

                  {/* Bottom accent line */}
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