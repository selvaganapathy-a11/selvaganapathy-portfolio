
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;

      setVisible(current < 90 || current < lastScroll.current);
      lastScroll.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`nav-shell ${visible ? "nav-visible" : "nav-hidden"}`}
    >
      {/* Logo */}
      <Link
        href="/#top"
        className="brand"
        onClick={closeMenu}
        aria-label="Selvaganapathy home"
      >
        SK<span>.</span>
      </Link>

      {/* Desktop navigation */}
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <Link key={link.label} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Right navigation actions */}
      <div className="nav-tools">
        <ThemeToggle />

        <Link
          href="/#contact"
          className="nav-cta"
          onClick={closeMenu}
        >
          Let's talk
          <ArrowUpRight size={15} />
        </Link>
      </div>

      {/* Mobile menu toggle */}
      <button
        className="menu-toggle"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>

      {/* Mobile navigation */}
      <nav
        id="mobile-navigation"
        className={`mobile-menu ${open ? "mobile-menu-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open}
      >
        {links.map((link, index) => (
          <Link
            key={link.label}
            href={link.href}
            onClick={closeMenu}
            tabIndex={open ? 0 : -1}
          >
            <small>0{index + 1}</small>
            {link.label}
          </Link>
        ))}

        <span>CHENNAI · INDIA</span>
      </nav>
    </header>
  );
}
