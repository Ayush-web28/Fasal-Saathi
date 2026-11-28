"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAppLanguage } from "@/context/LanguageContext";

export default function CTA() {
  const { isEnglish } = useAppLanguage();
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-forest to-leaf text-cream">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto text-center rounded-3xl bg-white/10 backdrop-blur-sm border border-cream/20 p-8 sm:p-12 shadow-warm"
      >
        <p className="text-3xl sm:text-4xl font-extrabold font-devanagari leading-snug">
          {isEnglish
            ? "Namaste! Tell us about your crop 🌾"
            : "नमस्ते! अपनी फसल के बारे में बताइए 🌾"}
        </p>
        <p className="mt-3 text-wheat/95 text-base sm:text-lg max-w-xl mx-auto">
          Namaste! Apni fasal ke baare mein bataiye — start speaking in your own
          language right now, no sign-up needed.
        </p>
        <div className="mt-8">
          <Link
            href="/assistant"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-cream text-forest hover:bg-wheat font-bold text-lg shadow-warm transition-transform hover:-translate-y-0.5 min-h-[56px]"
          >
            <span>🎙️</span>
            <span className="font-devanagari">
              {isEnglish ? "Get Crop Advice Now →" : "अपनी फसल की सलाह लें →"}
            </span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
