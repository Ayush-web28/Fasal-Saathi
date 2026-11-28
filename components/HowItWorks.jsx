"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "1",
    icon: "🗣️",
    hindi: "बोलिए",
    hinglish: "Baat Karein",
    desc: "माइक बटन दबाकर अपनी भाषा में सवाल पूछें — जैसे 'गेहूं में पीला रतुआ लग गया है' या 'आज मंडी भाव क्या है?'",
  },
  {
    step: "2",
    icon: "🌾",
    hindi: "समझें",
    hinglish: "Samjhein",
    desc: "Wispr Flow और Gemini आपकी आवाज़ को समझकर आपकी फसल, मौसम और नज़दीकी मंडी का डेटा निकालते हैं।",
  },
  {
    step: "3",
    icon: "✅",
    hindi: "सलाह पाएं",
    hinglish: "Salah Paayein",
    desc: "फसल साथी आपको सरल भाषा में बोलकर और बड़े कार्ड में सटीक उपाय बताता है — दवाई की मात्रा के साथ।",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 px-4 sm:px-6 bg-cream">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-wheat text-soil text-xs font-bold uppercase tracking-wider mb-3">
            कैसे काम करता है • How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-forest font-devanagari">
            सिर्फ 3 आसान कदम
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Dashed connector line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[18%] right-[18%] border-t-2 border-dashed border-soil/35"
          />

          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-white/75 border border-soil/15 shadow-soft"
            >
              <div className="relative z-10 w-20 h-20 rounded-full bg-forest text-cream flex items-center justify-center text-3xl shadow-warm mb-5">
                {item.icon}
                <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-soil text-cream text-xs font-bold flex items-center justify-center border-2 border-cream">
                  {item.step}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-forest font-devanagari">
                {item.hindi}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-soil mt-1">
                {item.hinglish}
              </p>
              <p className="mt-3 text-sm text-earth/90 leading-relaxed font-devanagari">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
