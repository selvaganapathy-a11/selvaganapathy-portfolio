"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import Reveal from "@/components/Reveal";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    const formData = new FormData(e.target);

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
      }),
    });

    if (res.ok) {
      setSuccess("Message sent successfully 🚀");
      e.target.reset();
    } else {
      setSuccess("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <Reveal>
      <section id="contact" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">

          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something powerful together"
            subtitle="Available for freelance, full-stack development, and production-ready website projects."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2">

            {/* LEFT */}
            <div>
              <h3 className="text-2xl font-semibold text-white">
                Get in touch
              </h3>

              <p className="mt-4 text-white/70 leading-relaxed">
                Looking for a developer who can design, build, deploy, and maintain your website?
                Let’s discuss your project and turn your idea into a live product.
              </p>

              <div className="mt-8 space-y-4 text-white/80">
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-violet-400" />
                  Selvaganapathy7743@gmail.com
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-violet-400" />
                  +91 63839 96274
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-violet-400" />
                  India
                </p>
              </div>

              {/* Quick CTA */}
              <div className="mt-6 flex gap-4">
                <a
                  href="mailto:Selvaganapathy7743@gmail.com"
                  className="px-5 py-2 rounded-full border border-white/20 hover:bg-white/10 transition"
                >
                  Email Me
                </a>

                <a
                  href="https://wa.me/916383996274"
                  target="_blank"
                  className="px-5 py-2 rounded-full bg-green-500 text-white hover:bg-green-400 transition"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* FORM */}
            <motion.form
              onSubmit={handleSubmit}
              whileHover={{ rotateX: 4, rotateY: -4 }}
              className="group relative space-y-4"
            >
              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/20 to-cyan-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

              <div className="relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-6 space-y-4">

                <input
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-violet-400"
                />

                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-violet-400"
                />

                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-violet-400"
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={loading}
                  className="w-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 py-3 font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.4)]"
                >
                  {loading ? "Sending..." : "Send Message"}
                </motion.button>

                {success && (
                  <p className="text-sm text-center text-white/70">
                    {success}
                  </p>
                )}
              </div>
            </motion.form>

          </div>
        </div>
      </section>
    </Reveal>
  );
}