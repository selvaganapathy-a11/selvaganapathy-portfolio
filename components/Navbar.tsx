"use client";

import { useState } from "react";
import { navLinks } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4">
      <div
        className="mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-full
        border border-white/10
        bg-black/40 backdrop-blur-xl
        px-6 py-3 shadow-[0_0_30px_rgba(0,0,0,0.3)]"
      >
        {/* LOGO */}
        <Link
          href="#home"
          className="text-lg font-bold tracking-wide text-white"
        >
          Selva<span className="text-violet-400">.</span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-sm text-white/60 hover:text-white transition group"
            >
              {link.name}

              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-violet-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* RIGHT BUTTON */}
        <div className="hidden md:block">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="rounded-full
            bg-gradient-to-r from-violet-500 to-cyan-500
            px-5 py-2 text-sm font-semibold text-white
            shadow-[0_0_20px_rgba(139,92,246,0.4)]
            hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]
            transition"
          >
            Hire Me
          </motion.a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mx-4 mt-3 rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl p-6 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-white/70 hover:text-white text-lg transition"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="#contact"
                className="mt-4 text-center rounded-full
                bg-gradient-to-r from-violet-500 to-cyan-500
                px-5 py-3 text-white font-semibold"
              >
                Hire Me
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}