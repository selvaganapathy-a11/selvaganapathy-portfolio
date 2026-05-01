"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function PremiumCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        rotateX: 4,
        rotateY: -4,
        scale: 1.01,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className={`rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  );
}