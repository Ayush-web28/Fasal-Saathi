"use client";

import { motion } from "framer-motion";
import { useAppLanguage } from "@/context/LanguageContext";

export default function ProblemSection() {
  const { isEnglish } = useAppLanguage();
  const stats = [
    {
      number: "70%+",
      hindi: "किसान टाइप नहीं कर पाते",
      english: "Farmers struggle with text-heavy apps & English jargon",
      icon: "📵",
    },
    {
      number: "₹15,000+",
      hindi: "सालाना नुकसान बचता है",
      english: "Saved per acre with timely pest & weather advice",
      icon: "🌱",
    },
    {
      number: "6 भाषाएँ",
      hindi: "अपनी मातृभाषा में बात",
      english: "Speak naturally in Hindi, Marathi, Telugu, Tamil, Odia or English",
      icon: "🗣️",
    },
  ];

  return (
    <section id="problem" className="py-16 sm:py-24 px-4 sm:px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Farmer Photo Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-warm border-4 border-wheat bg-wheat aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&w=900&q=80"
                alt="Indian farmer inspecting crops in field"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-forest/90 to-transparent text-cream">
                <p className="font-devanagari font-semibold text-sm sm:text-base">
                  “खेत में खड़े-खड़े बोलकर पूछना सबसे आसान है।”
                </p>
              </div>
            </div>
          </motion.div>

          {/* Problem Statement */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-wheat text-soil text-xs font-bold uppercase tracking-wider mb-3">
              {isEnglish ? "Why Voice?" : "क्यों ज़रूरी है • Why Voice?"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-forest font-devanagari leading-snug">
              {isEnglish
                ? "Typing is hard in the field — speaking is natural for every farmer"
                : "लिखना मुश्किल है, पर बोलना हर किसान जानता है"}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-earth/90 leading-relaxed">
              Most agricultural portals are built in English with complex forms.
              In rural India, rough hands, small screens, and regional dialects make
              typing impractical. <strong className="text-forest">Fasal Saathi</strong>{" "}
              replaces typing with a single walkie-talkie style voice button.
            </p>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {stats.map((item) => (
                <div
                  key={item.number}
                  className="p-5 rounded-2xl bg-white/80 border border-soil/15 shadow-soft"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-2xl font-extrabold text-forest font-devanagari">
                    {item.number}
                  </div>
                  <div className="mt-1 font-bold text-sm text-soil font-devanagari">
                    {item.hindi}
                  </div>
                  <p className="mt-1 text-xs text-earth/80 leading-relaxed">
                    {item.english}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
