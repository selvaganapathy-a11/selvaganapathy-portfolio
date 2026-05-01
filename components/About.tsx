"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

export default function About() {
  const items = [
    {
      title: "Production-Ready Engineering",
      text: "I build real-world web applications that are fast, scalable, and SEO-optimized — not just UI demos. Every project is designed for performance, conversion, and deployment.",
    },
    {
      title: "Business-Focused Development",
      text: "Worked on real estate and business websites where design directly impacts trust and leads. I focus on clean UX, clarity, and results-driven interfaces.",
    },
    {
      title: "End-to-End Deployment",
      text: "From development to live production — I handle VPS hosting, domain setup, DNS, SSL, and performance optimization to deliver complete solutions.",
    },
  ];

  return (
    <section id="about" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        
        {/* Heading */}
        <SectionHeading
          eyebrow="About Me"
          title="I don’t just build websites — I craft high-performance digital experiences."
          subtitle="Blending clean UI, scalable frontend architecture, and real-world deployment to deliver premium web products."
        />

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                rotateX: 6,
                rotateY: -6,
                scale: 1.03,
              }}
              className="group relative"
            >
              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/20 to-cyan-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

              {/* Card */}
              <div className="relative h-full rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-6 sm:p-7 shadow-[0_0_30px_rgba(139,92,246,0.15)] transition">
                
                <h3 className="text-lg sm:text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/70">
                  {item.text}
                </p>

                {/* Bottom Accent Line */}
                <div className="mt-6 h-[2px] w-0 bg-gradient-to-r from-violet-400 to-cyan-400 group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}