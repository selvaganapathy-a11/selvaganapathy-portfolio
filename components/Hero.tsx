"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PremiumCard from "./PremiumCard";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center px-4 sm:px-6 lg:px-8 pt-24 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-30 bg-[#05010d]" />

      {/* Glow */}
      <div className="absolute inset-0 -z-20 opacity-40">
        <div className="absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-violet-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] bg-cyan-500 rounded-full blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

        {/* LEFT */}
        <div className="text-center md:text-left">

          <p className="inline-block mb-5 px-4 py-2 text-xs rounded-full border border-white/10 bg-white/5 text-violet-300">
            3+ Years Experience • React • Next.js • SEO • Deployment
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Hi, I’m{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Selvaganapathy
            </span>
            <br />
           I build scalable, high-performance web applications that drive real business results.
          </h1>

          <p className="mt-6 text-white/70 max-w-xl leading-relaxed">
            Full Stack Developer specializing in React.js & Next.js, delivering scalable, SEO-optimized, and production-ready solutions for real-world businesses.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-semibold"
            >
              View Projects
            </a>

            <a
              href="/FullStack-Developer-Resume.pdf"
              download
              className="px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.4 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <PremiumCard className="p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl">

            {/* Image */}
            <div className="relative w-full h-[380px] rounded-2xl overflow-hidden">
              <Image
                src="/selva.png"   // 👈 your edited image
                alt="Selvaganapathy"
                fill
                className="object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            </div>

            {/* Info */}
            <div className="mt-4 text-center">
              <h3 className="text-lg font-semibold text-white">
                Full Stack Developer
              </h3>
              <p className="text-sm text-white/60">
                React • Next.js • SEO • Deployment
              </p>
            </div>

          </PremiumCard>
        </motion.div>
      </div>
    </section>
  );
}