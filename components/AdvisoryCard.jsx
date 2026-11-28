"use client";

import { motion } from "framer-motion";

const CATEGORY_META = {
  crop_advisory: { icon: "🌾", label: "फसल सलाह • Crop Advisory", border: "border-leaf" },
  mandi_price: { icon: "📊", label: "मंडी भाव • Mandi Price", border: "border-soil" },
  weather: { icon: "☁️", label: "मौसम जानकारी • Weather", border: "border-sky-600" },
  scheme_info: { icon: "🏛️", label: "सरकारी योजना • Govt Scheme", border: "border-terracotta" },
  general: { icon: "🌻", label: "कृषि मित्र • Krishi Mitra", border: "border-forest" },
};

export default function AdvisoryCard({ entry, onSpeak, isSpeaking }) {
  const meta = CATEGORY_META[entry.category] || CATEGORY_META.crop_advisory;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`w-full rounded-2xl bg-cream/95 backdrop-blur-sm border-l-4 ${meta.border} shadow-warm p-5 sm:p-6`}
    >
      {/* Top Bar: Category & Time */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-soil/15">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-wheat flex items-center justify-center text-xl">
            {meta.icon}
          </span>
          <span className="text-xs sm:text-sm font-bold text-soil uppercase tracking-wide font-devanagari">
            {meta.label}
          </span>
        </div>
        <span className="text-xs text-earth/70 font-medium">{entry.timestamp}</span>
      </div>

      {/* Farmer's Spoken Question */}
      {entry.query && (
        <div className="mt-4 bg-wheat/65 rounded-xl p-3.5 border border-soil/10">
          <p className="text-xs font-bold text-earth/70 uppercase tracking-wider mb-1">
            आपका सवाल • Your Question
          </p>
          <p className="text-base sm:text-lg font-semibold text-forest font-devanagari">
            “{entry.query}”
          </p>
        </div>
      )}

      {/* Advisor Response */}
      <div className="mt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <p className="text-xs font-bold text-leaf uppercase tracking-wider mb-1">
              फसल साथी की सलाह • Advisory
            </p>
            <p className="text-base sm:text-lg text-earth leading-relaxed font-devanagari">
              {entry.response}
            </p>
          </div>

          {onSpeak && (
            <button
              type="button"
              onClick={() => onSpeak(entry.response, entry.language)}
              className="shrink-0 w-12 h-12 rounded-full bg-wheat hover:bg-forest hover:text-cream text-forest flex items-center justify-center transition-colors shadow-sm"
              aria-label="Listen to advice"
              title="दोबारा सुनें (Listen again)"
            >
              <span className="text-xl">{isSpeaking ? "🔊" : "🔈"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Optional inline structured children (e.g. MandiCard, WeatherCard, SchemeCard) */}
      {entry.extraContent && <div className="mt-4">{entry.extraContent}</div>}
    </motion.article>
  );
}
