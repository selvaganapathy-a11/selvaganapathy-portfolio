"use client";

import type { ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import Navbar from "./Navbar";
import Cursor from "./Cursor";
import Preloader from "./Preloader";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scale = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX: scale }} aria-hidden="true" />;
}

export default function SiteShell({ children }: { children: ReactNode }) {
  useSmoothScroll();
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <Cursor />
      {children}
    </>
  );
}
