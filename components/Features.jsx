"use client";

import { motion } from "framer-motion";
import { useAppLanguage } from "@/context/LanguageContext";

const features = [
  {
    icon: "🎙️",
    hindi: "आवाज़ से सलाह",
    english: "Voice Advisory",
    desc: "बस बटन दबाकर अपनी भाषा में बोलें। न टाइपिंग की झंझट, न अंग्रेज़ी की ज़रूरत।",
  },
  {
    icon: "🌾",
    hindi: "फसल डॉक्टर",
    english: "Crop Doctor",
    desc: "पीले पत्ते, कीड़े या फफूंद? खाद और दवाई की सटीक मात्रा तुरंत जानें।",
  },
  {
    icon: "📊",
    hindi: "मंडी भाव",
    english: "Mandi Prices",
    desc: "अपने नज़दीकी मंडियों के ताज़ा दाम देखें और जानें कहाँ मिलेगा सबसे अच्छा भाव।",
  },
  {
    icon: "☁️",
    hindi: "मौसम अलर्ट",
    english: "Weather Alerts",
    desc: "अगले 3 दिनों की बारिश, नमी और हवा के हिसाब से छिड़काव और सिंचाई की सलाह।",
  },
  {
    icon: "🏛️",
    hindi: "सरकारी योजनाएँ",
    english: "Govt Schemes",
    desc: "PM-KISAN, फसल बीमा (PMFBY), KCC और Soil Health Card की सरल जानकारी।",
  },
  {
    icon: "📱",
    hindi: "किसी भी फोन पर",
    english: "Works on Any Phone",
    desc: "धीमे 2G/3G नेटवर्क पर भी तेज़ चलता है। बड़े बटन और साफ़ अक्षर।",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function Features() {
  const { isEnglish } = useAppLanguage();
  return (
    <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 bg-wheat/55">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-cream text-forest text-xs font-bold uppercase tracking-wider mb-3 border border-leaf/20">
            {isEnglish ? "Features" : "मुख्य सुविधाएँ • Features"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-forest font-devanagari">
            {isEnglish
              ? "Everything your farm needs, in one voice"
              : "खेती की हर ज़रूरत, एक आवाज़ में"}
          </h2>
          <p className="mt-3 text-earth/85 text-base sm:text-lg">
            Designed like talking to a trusted village krishi mitra — practical,
            local, and instant.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feat) => (
            <motion.div
              key={feat.english}
              variants={cardVariants}
              className="p-6 rounded-2xl bg-cream border-l-4 border-leaf shadow-soft hover:shadow-warm transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-wheat flex items-center justify-center text-3xl mb-4">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-forest font-devanagari">
                {feat.hindi}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-soil mt-0.5">
                {feat.english}
              </p>
              <p className="mt-3 text-sm text-earth/90 leading-relaxed font-devanagari">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
