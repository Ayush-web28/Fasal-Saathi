"use client";

import { motion } from "framer-motion";

/**
 * Gentle wheat/grain growing loader — replaces generic techy spinners
 * for 2G/3G loading states and advisory processing.
 */
export default function GrainLoader({ label = "फसल साथी जानकारी ला रहा है..." }) {
  return (
    <div
      className="w-full rounded-2xl bg-cream/95 border border-leaf/25 p-6 flex flex-col items-center justify-center gap-3 shadow-soft"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-end gap-2 h-10">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="text-2xl inline-block origin-bottom"
            animate={{ scaleY: [0.65, 1.15, 0.65], y: [3, -2, 3] }}
            transition={{
              duration: 1.1,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          >
            🌾
          </motion.span>
        ))}
      </div>
      <p className="text-sm sm:text-base font-bold text-forest font-devanagari">
        {label}
      </p>
      <div className="w-48 h-2 rounded-full bg-wheat overflow-hidden">
        <motion.div
          className="h-full bg-leaf rounded-full"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
