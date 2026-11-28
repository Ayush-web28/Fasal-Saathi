"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAppLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { isEnglish, setLanguage } = useAppLanguage();

  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-forest via-leaf to-soil">
      {/* Looping background video of Indian farmland with golden-green gradient fallback */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-golden-wheat-field-swaying-in-the-wind-42261-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Warm earthy gradient overlay for readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(45,80,22,0.72) 0%, rgba(74,124,46,0.48) 45%, rgba(92,64,51,0.82) 100%)",
        }}
      />

      {/* Subtle golden sun glow */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-amber-300/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream/90 text-forest text-sm font-semibold shadow-soft mb-6"
        >
          <span>🌾</span>
          <span>
            {isEnglish
              ? "Voice-First Agricultural Companion for India"
              : "भारतीय किसानों का अपना आवाज़ साथी"}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-cream leading-tight tracking-tight drop-shadow-md"
        >
          {isEnglish ? "Your Crop, Your Voice" : "आपकी फसल, आपकी आवाज़"}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 text-xl sm:text-2xl font-semibold text-wheat/95 tracking-wide font-devanagari"
        >
          {isEnglish ? "आपकी फसल, आपकी आवाज़" : "Your Crop, Your Voice"}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-cream/90 leading-relaxed"
        >
          {isEnglish
            ? "Namaste! Ask by voice in your own language — get instant advice on crop diseases, fertilizer & pesticide dosages, today's mandi prices, weather, and government schemes."
            : "नमस्ते! अपनी भाषा में बोलकर पूछें — फसल की बीमारी, खाद-दवाई की सही मात्रा, आज के मंडी भाव, मौसम और सरकारी योजनाओं की पूरी जानकारी।"}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/assistant"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-cream text-forest hover:bg-wheat font-bold text-lg shadow-warm transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 min-h-[56px]"
          >
            <span className="text-2xl">🎙️</span>
            <span>{isEnglish ? "Start Talking Now" : "अभी शुरू करें — बात करें"}</span>
          </Link>

          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-forest/75 hover:bg-forest text-cream border border-cream/30 font-semibold text-base backdrop-blur-sm transition-all flex items-center justify-center gap-2 min-h-[56px]"
          >
            <span>📅</span>
            <span>{isEnglish ? "Farmer Dashboard" : "मेरी खेती डैशबोर्ड"}</span>
          </Link>
        </motion.div>

        {/* Quick-click language chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm text-wheat/95 font-medium"
        >
          {[
            { code: "en-IN", label: "English" },
            { code: "hi-IN", label: "हिंदी" },
            { code: "mr-IN", label: "मराठी" },
            { code: "te-IN", label: "తెలుగు" },
            { code: "ta-IN", label: "தமிழ்" },
            { code: "or-IN", label: "ଓଡ଼ିଆ" },
          ].map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLanguage(item.code)}
              className="px-3.5 py-1.5 rounded-full bg-black/25 hover:bg-cream hover:text-forest backdrop-blur-sm transition-colors"
            >
              {item.label}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
