"use client";

import { motion } from "framer-motion";

const BAR_HEIGHTS = [16, 28, 42, 24, 48, 34, 20, 44, 30, 18, 36, 22];

export default function VoiceVisualizer({ active = false, mode = "listening" }) {
  return (
    <div
      className="flex items-center justify-center gap-1.5 h-14 px-4"
      aria-label={active ? "Audio waveform active" : "Audio waveform idle"}
    >
      {BAR_HEIGHTS.map((maxH, idx) => (
        <motion.span
          key={idx}
          className={`w-1.5 rounded-full ${
            mode === "speaking" ? "bg-soil" : "bg-leaf"
          }`}
          animate={
            active
              ? {
                  height: [8, maxH, 12, maxH * 0.85, 8],
                  opacity: [0.6, 1, 0.7, 1, 0.6],
                }
              : {
                  height: 8,
                  opacity: 0.35,
                }
          }
          transition={
            active
              ? {
                  duration: 0.9 + (idx % 4) * 0.15,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.05,
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}
