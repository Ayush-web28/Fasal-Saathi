"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppLanguage, APP_LANGUAGES } from "@/context/LanguageContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, isEnglish } = useAppLanguage();

  useEffect(() => {
    const saved = localStorage.getItem("fasal_high_contrast") === "true";
    setHighContrast(saved);
    document.documentElement.classList.toggle("high-contrast", saved);
  }, []);

  const toggleContrast = () => {
    const next = !highContrast;
    setHighContrast(next);
    localStorage.setItem("fasal_high_contrast", String(next));
    document.documentElement.classList.toggle("high-contrast", next);
  };

  const navLinks = [
    { href: "/", label: isEnglish ? "Home" : "होम" },
    { href: "/assistant", label: isEnglish ? "Voice Assistant" : "बात करें" },
    { href: "/dashboard", label: isEnglish ? "Dashboard" : "मेरी खेती" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-soil/15 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Fasal Saathi Home"
        >
          <span className="w-10 h-10 rounded-full bg-forest text-cream flex items-center justify-center text-xl shadow-sm group-hover:scale-105 transition-transform">
            🌾
          </span>
          <div className="leading-tight">
            <span className="block font-bold text-lg text-forest">
              {isEnglish ? "Fasal Saathi" : "फसल साथी"}
            </span>
            <span className="block text-[11px] font-semibold tracking-wide text-soil uppercase">
              {isEnglish ? "Your Crop, Your Voice" : "Fasal Saathi"}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  active
                    ? "bg-forest text-cream shadow-sm"
                    : "text-earth hover:bg-wheat/70 hover:text-forest"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Site-wide Language Switcher */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select site language"
            className="px-3 py-2 rounded-full text-xs font-bold bg-wheat/80 text-forest border border-soil/20 hover:bg-wheat cursor-pointer min-h-[38px]"
          >
            {APP_LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                🌐 {l.native} ({l.name})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={toggleContrast}
            className={`px-3 py-2 rounded-full text-xs font-bold border transition-colors min-h-[38px] ${
              highContrast
                ? "bg-forest text-cream border-forest"
                : "bg-wheat/70 text-forest border-soil/20 hover:bg-wheat"
            }`}
            aria-pressed={highContrast}
            title="High Contrast mode for bright sunlight"
          >
            ☀️ {highContrast ? "Normal" : isEnglish ? "Contrast" : "तेज़ रोशनी"}
          </button>

          <Link
            href="/assistant"
            className="ml-1 px-5 py-2.5 rounded-full bg-leaf hover:bg-forest text-cream font-semibold text-sm shadow-soft transition-all flex items-center gap-2"
          >
            <span>🎙️</span>
            <span>{isEnglish ? "Talk Now" : "सलाह लें"}</span>
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select site language"
            className="px-2.5 py-2 rounded-xl text-xs font-bold bg-wheat/80 text-forest border border-soil/20"
          >
            {APP_LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                🌐 {l.native}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="p-2.5 rounded-xl bg-wheat/70 text-forest hover:bg-wheat transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream border-b border-soil/15 overflow-hidden"
          >
            <div className="px-4 py-3 flex flex-col gap-2">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-4 py-3.5 rounded-xl font-semibold flex items-center justify-between ${
                      active
                        ? "bg-forest text-cream"
                        : "bg-wheat/50 text-forest hover:bg-wheat"
                    }`}
                  >
                    <span className="text-base">{link.label}</span>
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={toggleContrast}
                className="px-4 py-3 rounded-xl bg-wheat/60 text-forest font-bold text-sm flex items-center justify-between"
              >
                <span>☀️ High Contrast (Sunlight)</span>
                <span>{highContrast ? "ON" : "OFF"}</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
