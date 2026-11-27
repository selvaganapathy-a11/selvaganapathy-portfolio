
"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Code2,
  Layers3,
  Server,
  Gauge,
  Database,
  Cloud,
} from "lucide-react";

import { profile } from "@/lib/data";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <div className="scene-fallback" aria-hidden="true" />,
});

const stats = [
  {
    value: profile.experience,
    label: "Years of professional experience",
    icon: Code2,
  },
  {
    value: profile.websites,
    label: "Production websites delivered",
    icon: Layers3,
  },
  {
    value: profile.liveProjects,
    label: "Live projects supported",
    icon: Server,
  },
  {
    value: profile.performance,
    label: "Reported page-load improvement",
    icon: Gauge,
  },
];

const technologies = [
  "REACT.JS",
  "NEXT.JS",
  "TYPESCRIPT",
  "NODE.JS",
  "PHP",
  "MYSQL",
  "REST APIS",
  "AWS EC2",
  "WORDPRESS",
  "NGINX",
];

const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const animationDuration = reduceMotion ? 0 : 0.8;

  return (
    <section
      className="hero hero-cinematic"
      id="top"
      aria-labelledby="hero-title"
    >
      {/* Background effects */}
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      {/* Top metadata */}
      <div className="hero-meta">
        <span>
          <i className="availability-dot" aria-hidden="true" />
          OPEN TO FULL-STACK DEVELOPER OPPORTUNITIES
        </span>

        <span>CHENNAI, INDIA · 2026</span>
      </div>

      <div className="hero-main">
        {/* LEFT: CONTENT */}
        <div className="hero-copy">
          <motion.p
            className="hero-eyebrow"
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{
              duration: animationDuration,
              delay: 0.15,
            }}
          >
            <span className="eyebrow-line" />
            FULL-STACK DEVELOPER
            <span className="hero-eyebrow-divider">/</span>
            REACT.JS · NEXT.JS · NODE.JS
          </motion.p>

          {/* Main hiring-focused headline */}
          <h1 className="hero-heading" id="hero-title">
            <span className="line-mask">
              <motion.span
                initial={reduceMotion ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: animationDuration,
                  delay: 0.2,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                FULL-STACK
              </motion.span>
            </span>

            <span className="line-mask">
              <motion.span
                initial={reduceMotion ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: animationDuration,
                  delay: 0.34,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                WEB
              </motion.span>
            </span>

            <span className="line-mask">
              <motion.span
                className="hero-gradient-text"
                initial={reduceMotion ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: animationDuration,
                  delay: 0.48,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                DEVELOPER<span>.</span>
              </motion.span>
            </span>
          </h1>

          {/* Professional introduction */}
          <motion.p
            className="hero-description"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: animationDuration,
              delay: 0.7,
            }}
          >
            I'm <strong>{profile.name}</strong>, a Full-Stack Developer with{" "}
            <strong>3.5+ years of professional experience</strong> building,
            enhancing and deploying production-ready websites and
            lead-generation platforms.
            <br />
            <br />
            I work across <strong>React.js, Next.js and TypeScript</strong> on
            the frontend, with <strong>Node.js, PHP, MySQL and REST APIs</strong>{" "}
            for backend integrations. I also bring hands-on experience in{" "}
            <strong>CRM integrations, AWS/VPS hosting and production
            deployments</strong>.
          </motion.p>

          {/* Key engineering strengths */}
          <motion.div
            className="hero-position"
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: animationDuration,
              delay: 0.9,
            }}
          >
            <span className="position-icon">
              <ArrowUpRight size={16} />
            </span>

            <span>
              From responsive interfaces to backend integrations and
              production deployment.
            </span>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: animationDuration,
              delay: 1.05,
            }}
          >
            <a href="#work" className="hero-button hero-button-primary">
              Explore my projects
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="hero-button hero-button-secondary">
              Discuss an opportunity
              <ArrowRight size={17} />
            </a>

            <a
              href={profile.resume}
              download
              className="hero-resume-link"
            >
              Download résumé
              <ArrowDown size={14} />
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            className="hero-social"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: animationDuration,
              delay: 1.2,
            }}
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={18} />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} />
            </a>

            <span className="social-divider" />

            <span>CODE · INTEGRATE · DEPLOY</span>
          </motion.div>
        </div>

        {/* RIGHT: 3D VISUAL */}
        <div
          className="hero-art"
          aria-label="Abstract interactive 3D technology sculpture"
        >
          <div className="hero-art-label">
            <span>01 / THE DEVELOPER</span>
            <span>END-TO-END ENGINEERING</span>
          </div>

          <div className="hero-orb-container">
            <div className="hero-orb-glow" aria-hidden="true" />

            <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
            <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
            <div className="hero-orbit hero-orbit-three" aria-hidden="true" />

            {!reduceMotion && <Scene />}

            {reduceMotion && (
              <div className="scene-fallback" aria-hidden="true" />
            )}

            <div className="hero-floating-label hero-floating-top">
              <span className="floating-dot" />

              <div>
                <small>FRONTEND ENGINEERING</small>
                <strong>REACT · NEXT.JS</strong>
              </div>
            </div>

            <div className="hero-floating-label hero-floating-bottom">
              <span className="floating-code">{"</>"}</span>

              <div>
                <small>BACKEND & DEPLOYMENT</small>
                <strong>API · CLOUD · DATABASE</strong>
              </div>
            </div>
          </div>

          {/* Career statistics */}
          <div className="hero-stats" aria-label="Career highlights">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  className="hero-stat"
                  key={stat.label}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.55,
                    delay: reduceMotion ? 0 : index * 0.1,
                  }}
                >
                  <Icon
                    size={17}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <strong>{stat.value}</strong>

                  <span>{stat.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Technology stack */}
      <div className="hero-tech-strip">
        <span className="tech-label">TECHNOLOGIES I WORK WITH</span>

        <div className="hero-tech-list">
          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="hero-bottom">
        <span>
          BUILDING PRODUCTION-READY WEB SOLUTIONS
        </span>

        <a href="#about" aria-label="Scroll to About section">
          DISCOVER MORE
          <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}
