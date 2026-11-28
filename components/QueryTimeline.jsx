"use client";

import { motion } from "framer-motion";

const CATEGORY_ICON = {
  crop_advisory: "🌾",
  mandi_price: "📊",
  weather: "☁️",
  scheme_info: "🏛️",
  general: "🌻",
};

export default function QueryTimeline({ items = [], onToggleBookmark, onSpeak }) {
  if (!items.length) {
    return (
      <div className="rounded-2xl bg-white/80 border border-soil/15 p-8 text-center">
        <p className="text-3xl mb-2">🌱</p>
        <p className="font-bold text-forest text-lg font-devanagari">
          अभी कोई पिछला सवाल नहीं है
        </p>
        <p className="text-sm text-earth/80 mt-1">
          Ask your first question in Voice Assistant to see your farm history here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item, idx) => (
        <motion.div
          key={item.id || idx}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.04 }}
          className="relative pl-7 border-l-2 border-leaf/35"
        >
          <span className="absolute -left-[15px] top-4 w-7 h-7 rounded-full bg-cream border-2 border-leaf flex items-center justify-center text-sm shadow-sm">
            {CATEGORY_ICON[item.category] || "🌾"}
          </span>

          <div className="rounded-2xl bg-white/90 border border-soil/15 shadow-soft p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold text-soil uppercase tracking-wider">
                  {item.timestamp || "Today"}
                </span>
                <h4 className="font-bold text-forest text-base font-devanagari mt-0.5">
                  “{item.query}”
                </h4>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {onSpeak && (
                  <button
                    type="button"
                    onClick={() => onSpeak(item.response, item.language)}
                    className="w-10 h-10 rounded-full bg-wheat/80 hover:bg-forest hover:text-cream text-forest flex items-center justify-center transition-colors"
                    title="सुनें (Listen)"
                    aria-label="Listen"
                  >
                    🔈
                  </button>
                )}
                {onToggleBookmark && (
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(item.id, !item.bookmarked)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      item.bookmarked
                        ? "bg-soil text-cream"
                        : "bg-wheat/80 text-earth hover:bg-wheat"
                    }`}
                    title={item.bookmarked ? "सहेजा गया (Saved)" : "सहेजें (Save)"}
                    aria-label="Bookmark advice"
                  >
                    {item.bookmarked ? "★" : "☆"}
                  </button>
                )}
              </div>
            </div>
            <p className="mt-2.5 text-sm text-earth/90 leading-relaxed font-devanagari">
              {item.response}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
