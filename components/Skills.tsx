"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Layers, Server, Wrench, Rocket } from "lucide-react";


export default function Skills() {
  const skillGroups = [
  {
    title: "Frontend",
    icon: <Layers className="w-5 h-5 text-violet-400" />,
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend",
    icon: <Server className="w-5 h-5 text-cyan-400" />,
    items: ["Node.js", "PHP", "WordPress", "Strapi"],
  },
  {
    title: "Tools & Database",
    icon: <Wrench className="w-5 h-5 text-yellow-400" />,
    items: [
      "MySQL",
      "Git",
      "Figma",
      "Framer Motion",
    ],
  },
  {
    title: "Deployment",
    icon: <Rocket className="w-5 h-5 text-emerald-400" />,
    items: [
      "GoDaddy",
      "Hostinger","Vercel",
      "SEO Optimization",
      "Responsive Design",
      "Performance Optimization",
      "VPS Hosting",
      "DNS Configuration",
    ],
  },
];
  return (
    <section id="skills" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">

        <SectionHeading
          eyebrow="Tech Stack"
          title="Technologies I use to build scalable web applications"
          subtitle="Focused on performance, clean architecture, and production-ready delivery."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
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

                {/* Title + Icon */}
                <div className="flex items-center gap-2 mb-4">
                  {group.icon}
                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs rounded-full border border-white/10 bg-white/5 text-white/80 hover:text-violet-300 hover:border-violet-400/40 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Bottom line */}
                <div className="mt-6 h-[2px] w-0 bg-gradient-to-r from-violet-400 to-cyan-400 group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}