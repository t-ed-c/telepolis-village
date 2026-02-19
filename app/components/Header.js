"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import SocialIcons from "./SocialIcons";

const navLinks = [
  { label: "HOME",         href: "#hero" },
  { label: "OUR TRIPS",    href: "#services" },
  { label: "DESTINATIONS", href: "#services" },
  { label: "ABOUT US",     href: "#welcome" },
  { label: "TESTIMONIALS", href: "#testimonials" },
  { label: "BLOG",         href: "#contact" },
  { label: "CONTACT US",   href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Prevent body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      {/* ── TOP BAR ── */}
      <div className="bg-forest hidden md:flex items-center justify-between px-6 py-2 text-white text-xs safe-top">
        {/* Social icons */}
        <SocialIcons iconSize={15} gap="gap-3" baseClass="hover:text-gold transition-colors duration-200" />

        {/* Centre tagline */}
        <p className="hidden lg:block text-center text-[10px] tracking-wide max-w-xl leading-relaxed uppercase opacity-80">
          Telepolis Village is home and an inviting resort that blend modern amenities with the warmth of rural Kenya.
        </p>

        {/* Right links */}
        <div className="flex items-center gap-4 text-xs font-medium tracking-widest uppercase">
          <a href="#" className="hover:text-gold transition-colors">FAQ</a>
          <span className="opacity-40">|</span>
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
        </div>
      </div>

      {/* ── MAIN NAVBAR ── */}
      <header
        data-mobile-nav
        className={`fixed top-0 md:top-[36px] left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-forest shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="#hero"
            className="font-heading text-gold text-xl md:text-2xl font-bold tracking-widest uppercase leading-none select-none"
          >
            Telepolis
            <span className="block text-white text-sm font-light tracking-[0.3em]">Village</span>
          </Link>

          {/* Desktop right side */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="#contact"
              className="bg-white text-forest font-heading font-semibold text-sm tracking-widest uppercase px-6 py-2.5 rounded-sm hover:bg-gold hover:text-white transition-colors duration-200"
            >
              Contact Us
            </Link>
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex flex-col justify-center gap-1.5 w-10 h-10 cursor-pointer group"
            >
              <span className="block h-0.5 w-6 bg-white group-hover:bg-gold transition-colors" />
              <span className="block h-0.5 w-4 bg-white group-hover:bg-gold transition-colors ml-auto" />
              <span className="block h-0.5 w-6 bg-white group-hover:bg-gold transition-colors" />
            </button>
          </div>

          {/* Mobile hamburger — 48×48 touch target */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden flex flex-col justify-center items-end gap-1.5 w-12 h-12 cursor-pointer -mr-1"
          >
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-4 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
          </button>
        </div>
      </header>

      {/* ── FULL-SCREEN MOBILE MENU OVERLAY ── */}
      <div
        className={`fixed inset-0 z-[100] bg-forest flex flex-col transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Close button */}
        <div className="flex justify-between items-center px-6 py-5">
          <span className="font-heading text-gold text-xl font-bold tracking-widest">
            Telepolis <span className="text-white font-light">Village</span>
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="text-white hover:text-gold w-12 h-12 flex items-center justify-center text-3xl transition-colors -mr-1"
          >
            ×
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mx-6" />

        {/* Nav links */}
        <nav className="flex flex-col items-center justify-center flex-1 gap-2">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="font-heading text-white text-3xl md:text-4xl font-semibold tracking-widest uppercase hover:text-gold transition-colors duration-200 py-2"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Divider */}
        <div className="h-px bg-white/10 mx-6" />

        {/* Social icons footer */}
        <div className="flex items-center justify-center py-6">
          <SocialIcons iconSize={20} gap="gap-7" baseClass="text-white/70 hover:text-gold transition-colors duration-200" />
        </div>
      </div>
    </>
  );
}
