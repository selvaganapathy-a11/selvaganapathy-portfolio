
"use client";
import "./About.css";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  Code2,
  Layers3,
  Rocket,
  Sparkles,
} from "lucide-react";

import Reveal from "./Reveal";
import { profile } from "@/lib/data";

const chapters = [
  {
    n: "01",
    label: "THE FOUNDATION",
    title: "Curiosity into craft.",
    text: "My journey began with a foundation in Mathematics and a curiosity for how digital experiences work. I transformed that curiosity into a professional career building for the web.",
    icon: Sparkles,
    tags: ["Mathematics", "Problem Solving", "Web Development"],
  },
  {
    n: "02",
    label: "FRONTEND ENGINEERING",
    title: "From pixels to products.",
    text: "I translate design intent into responsive interfaces, reusable React components and intuitive user journeys. My focus is on performance, precision and maintainable architecture.",
    icon: Code2,
    tags: ["React.js", "Next.js", "TypeScript"],
  },
  {
    n: "03",
    label: "FULL-STACK DEVELOPMENT",
    title: "Beyond the browser.",
    text: "I work across APIs, CMS platforms, databases and deployment infrastructure, helping digital products move from development into reliable production.",
    icon: Layers3,
    tags: ["Node.js", "PHP", "MySQL", "REST APIs"],
  },
  {
    n: "04",
    label: "REAL-WORLD IMPACT",
    title: "Impact that ships.",
    text: "Across real-estate and business clients, I have delivered 20+ production websites and supported 20+ live projects, with a focus on performance, reliability and quality.",
    icon: Rocket,
    tags: ["20+ Websites", "Production", "Performance"],
  },
];

export default function About() {
  const storyRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });

  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [1, 1.07, 1.12, 1.03]
  );

  const imageRotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0, -1.5, 1]
  );

  const gradeOpacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [0.2, 0.45, 0.65, 0.3]
  );

  return (
    <section className="section about-section" id="about">

      {/* Section heading */}
      <div className="section-kicker about-kicker">
        <span>01 / THE PERSON</span>
        <span>ABOUT ME</span>
      </div>

      <div className="about-layout">

        {/* LEFT: Portrait */}
        <div className="about-sticky">

          <motion.div
            className="about-photo"
            style={
              reduceMotion
                ? undefined
                : {
                    scale: imageScale,
                    rotate: imageRotate,
                  }
            }
          >

            <Image
              src="/images/me.jpg"
              alt="Portrait of Selvaganapathy K, Full-Stack Developer"
              fill
              priority={false}
              sizes="(max-width: 768px) 92vw, (max-width: 1100px) 45vw, 38vw"
              className="about-image"
            />

            <div className="about-photo-overlay" />

            <motion.div
              className="photo-grade"
              style={reduceMotion ? undefined : { opacity: gradeOpacity }}
            />

            {/* Top label */}
            <div className="about-photo-top">
              <span className="about-photo-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            {/* Portrait identity */}
            <div className="photo-caption">
              <div>
                <span className="photo-caption-small">
                  DEVELOPER / CREATOR
                </span>
                <h3>SELVA<span>.</span></h3>
                <p>Building beyond the browser.</p>
              </div>

              <div className="photo-caption-icon">
                <ArrowDownRight size={23} />
              </div>
            </div>

            {/* Floating experience badge */}
            <div className="about-experience-badge">
              <strong>3.5<span>+</span></strong>
              <span>YEARS OF<br />EXPERIENCE</span>
            </div>

          </motion.div>

          {/* Quote */}
          <div className="about-aside">
            <span className="about-aside-mark">“</span>
            <p>
              Good technology should feel effortless.
              <span> Great technology makes it possible.</span>
            </p>
          </div>

        </div>

        {/* RIGHT: Story */}
        <div className="about-story" ref={storyRef}>

          <Reveal>
            <div className="about-intro">

              <span className="eyebrow">
                A DEVELOPER WITH RANGE
              </span>

              <h2>
                Curious by nature.
                <br />
                <em>Precise by craft.</em>
              </h2>

              <p className="body-large">
                {profile.summary}
              </p>

              <div className="about-scroll-hint">
                <span>SCROLL THROUGH MY JOURNEY</span>
                <ArrowDown size={15} />
              </div>

            </div>
          </Reveal>

          {/* Story chapters */}
          <div className="about-chapters">

            {chapters.map((chapter, index) => {
              const Icon = chapter.icon;

              return (
                <motion.article
                  className="story-step"
                  key={chapter.n}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 35 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.7,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                >

                  <div className="story-step-top">

                    <span className="story-number">
                      {chapter.n}
                    </span>

                    <span className="story-label">
                      {chapter.label}
                    </span>

                    <Icon size={19} className="story-icon" />

                  </div>

                  <h3>{chapter.title}</h3>

                  <p>{chapter.text}</p>

                  <div className="story-tags">
                    {chapter.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                </motion.article>
              );
            })}

          </div>

          {/* Facts */}
          <div className="about-facts">

            <div className="about-fact">
              <strong>3.5<span>+</span></strong>
              <span>YEARS IN DEVELOPMENT</span>
            </div>

            <div className="about-fact">
              <strong>20<span>+</span></strong>
              <span>WEBSITES DELIVERED</span>
            </div>

            <div className="about-fact">
              <strong>20<span>+</span></strong>
              <span>LIVE PROJECTS</span>
            </div>

          </div>

          <a href="#work" className="about-next-link">
            EXPLORE MY SELECTED WORK
            <ArrowDownRight size={19} />
          </a>

        </div>

      </div>

    </section>
  );
}
