"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function Projects() {
  const projects = [
    {
      title: "Prince Foundations",
      desc: "Premium business website with responsive architecture and SEO-first implementation.",
      tech: ["React.js", "Tailwind", "SEO"],
      image: "/projects/prince.webp",
      live: "https://princefoundations.com/",
    },
    {
      title: "Sameera Estates",
      desc: "Modern real estate landing page optimized for conversions and mobile experience.",
      tech: ["Next.js", "Responsive UI", "Landing Page"],
      image: "/projects/sameera-estates.jpg",
      live: "https://sameeraestates.com/",
    },
    {
      title: "Kamadhenu Infra",
      desc: "Production-ready project website focused on visual hierarchy and lead generation.",
      tech: ["Next.js", "SEO", "Frontend","Node.js"],
      image: "/projects/kamadhenu.jpg",
      live: "https://kamadhenuinfra.com/",
    },
    {
      title: "VGN Meridian Heights",
      desc: "High-impact property website with premium sections and responsive frontend design.",
      tech: ["React.js", "Tailwind", "Modern UI"],
      image: "/projects/vgn.webp",
      live: "https://vgnmeridianheights.com/",
    },
    {
      title: "Infinium Realty",
      desc: "Ongoing production maintenance, updates, frontend enhancements, and deployment support.",
      tech: ["Next.js", "Maintenance", "Node.js"],
      image: "/projects/infinium.jpg",
      live: "https://infiniumrealty.com/",
    },
    {
      title: "Epitome Projects",
      desc: "Frontend enhancement and website maintenance work for a live business website.",
      tech: ["Strapi ", "Frontend", "Next.js","Node.js",],
      image: "/projects/epitome.webp",
      live: "https://epitomeprojects.in/",
    },
  ];

  return (
    <Reveal>
      <section id="projects" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Featured Projects"
            title="Real-world projects built for performance, usability, and business impact"
            subtitle="Production websites with modern UI, SEO optimization, and scalable frontend architecture."
          />

          {/* Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <motion.a
                key={project.title}
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  rotateX: 6,
                  rotateY: -6,
                  scale: 1.03,
                }}
                className="group relative block"
              >
                {/* Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/20 to-cyan-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

                {/* Card */}
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-[0_0_30px_rgba(139,92,246,0.15)]">

                  {/* Image */}
                  <div className="relative h-52 sm:h-56 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                      {project.desc}
                    </p>

                    {/* Tech */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="text-xs px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/75 hover:text-violet-300 hover:border-violet-400/40 transition"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-sm text-violet-400 font-medium">
                        View Project →
                      </span>
                    </div>

                    {/* Bottom line */}
                    <div className="mt-4 h-[2px] w-0 bg-gradient-to-r from-violet-400 to-cyan-400 group-hover:w-full transition-all duration-500" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

        </div>
      </section>
    </Reveal>
  );
}