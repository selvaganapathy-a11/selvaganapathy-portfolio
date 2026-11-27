"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/lib/data";
import Reveal from "./Reveal";

const orbit = ["REACT", "NEXT.JS", "NODE.JS", "TYPESCRIPT", "PHP", "MYSQL", "AWS", "WORDPRESS"];

export default function Skills() {
  const [selected, setSelected] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="section skills-section" id="skills">
      <div className="section-kicker"><span>03 / TOOLKIT</span><span>CRAFT &amp; CAPABILITY</span></div>
      <Reveal>
        <p className="eyebrow">THE RIGHT TOOL FOR THE JOB</p>
        <h2>Versatile stack.<br /><em>One clear focus.</em></h2>
        <p className="section-intro">I move comfortably between interface engineering, backend integrations and the infrastructure that keeps products running.</p>
      </Reveal>

      <div className="skills-layout">
        <div className="skill-orbit" aria-label="Core technologies">
          <div className="orbit-ring ring-a" /><div className="orbit-ring ring-b" />
          <div className="orbit-core"><span>SK</span><small>STACK / 2026</small></div>
          {orbit.map((item, index) => (
            <motion.span
              key={item}
              className={`orbit-chip chip-${index}`}
              animate={reduceMotion ? undefined : { y: [0, -7, 0], rotate: [0, 2, 0] }}
              transition={reduceMotion ? undefined : { duration: 3 + index * 0.25, repeat: Infinity, ease: "easeInOut" }}
            >
              {item}
            </motion.span>
          ))}
        </div>

        <div className="skill-list">
          {skills.map((skill, index) => (
            <button
              key={skill.group}
              type="button"
              className={`skill-group ${selected === index ? "selected" : ""}`}
              onClick={() => setSelected(selected === index ? -1 : index)}
              aria-expanded={selected === index}
            >
              <span className="skill-group-head"><small>0{index + 1}</small><strong>{skill.group}</strong><i>{selected === index ? "−" : "+"}</i></span>
              {selected === index && (
                <motion.div className="skill-tags" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                  {skill.items.map((item) => <span key={item}>{item}</span>)}
                </motion.div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="marquee" aria-hidden="true"><div>{[...orbit, ...orbit].map((item, index) => <span key={`${item}-${index}`}>{item} <b>✳</b></span>)}</div></div>
    </section>
  );
}
