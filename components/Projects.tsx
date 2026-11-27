"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    if (!section || !sticky || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 761px)", () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth * 0.82);
      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance() + window.innerHeight * 0.35}`,
          pin: sticky,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.min(projects.length - 1, Math.floor(self.progress * projects.length));
            setActive((current) => current === next ? current : next);
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    const refreshTimer = window.setTimeout(refresh, 250);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(refreshTimer);
      media.revert();
    };
  }, []);

  return (
    <section className="projects-section" id="work" ref={sectionRef}>
      <div className="projects-sticky" ref={stickyRef}>
        <div className="section-kicker"><span>02 / SELECTED WORK</span><span>2023 — 2026</span></div>
        <div className="projects-heading">
          <div><p className="eyebrow">BUILT, SHIPPED &amp; SUPPORTED</p><h2>Selected<br /><em>work.</em></h2></div>
          <div className="project-progress">
            <span>{String(active + 1).padStart(2, "0")} <i>/ {String(projects.length).padStart(2, "0")}</i></span>
            <div><b style={{ width: `${((active + 1) / projects.length) * 100}%` }} /></div>
            <small>SCROLL TO EXPLORE</small>
          </div>
        </div>

        <div className="project-track" ref={trackRef}>
          {projects.map((project, index) => (
            <Link
              href={`/projects/${project.slug}`}
              className="project-card"
              key={project.slug}
              onMouseEnter={() => setActive(index)}
              data-cursor="VIEW"
              aria-label={`View ${project.name} case study`}
            >
              <div className="project-visual" style={{ background: project.visual }}>
                <div className="visual-grid" />
                <span className="visual-label">{project.category}</span>
                <div className="mock-window">
                  <div className="mock-top"><i /><i /><i /><span>{project.name.toUpperCase()}</span></div>
                  <div className="mock-content">
                    <b>{project.name.split(" ")[0]}<br /><em>{project.name.split(" ").slice(1).join(" ")}</em></b>
                    <span>DISCOVER MORE <ArrowUpRight size={13} /></span>
                  </div>
                </div>
                <span className="visual-number">{project.number}</span>
              </div>
              <div className="project-info">
                <div><span>{project.number} / {project.category}</span><h3>{project.name}</h3><p>{project.pitch}</p></div>
                <MoveUpRight className="project-arrow" size={24} aria-hidden="true" />
              </div>
              <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </Link>
          ))}
        </div>
        <div className="projects-foot"><span>05 SELECTED PROJECTS</span><span>SCROLL TO EXPLORE →</span></div>
      </div>
    </section>
  );
}
