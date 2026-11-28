"use client";

import { motion } from "framer-motion";

export default function MandiCard({ data }) {
  if (!data || !data.mandis?.length) return null;

  const maxPrice = Math.max(...data.mandis.map((m) => m.price));

  return (
    <div className="rounded-2xl bg-white/90 border border-soil/20 p-4 sm:p-5 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-soil/15">
        <div>
          <h4 className="font-bold text-forest text-base sm:text-lg font-devanagari">
            📊 {data.cropHindi} ({data.cropEnglish}) — आज के मंडी भाव
          </h4>
          <p className="text-xs text-earth/75">अपडेट: {data.updatedAt} • {data.unit}</p>
        </div>
        {data.bestMandi && (
          <span className="px-3 py-1 rounded-full bg-leaf/15 text-forest text-xs font-bold font-devanagari">
            🏆 सबसे अच्छा: {data.bestMandi.name} (₹{data.bestMandi.price.toLocaleString("en-IN")})
          </span>
        )}
      </div>

      {/* Visual Bar Comparison */}
      <div className="mt-4 space-y-3">
        {data.mandis.map((mandi, idx) => {
          const widthPct = Math.max(25, Math.round((mandi.price / maxPrice) * 100));
          const isBest = idx === 0;
          const isPositive = String(mandi.trend).startsWith("+");

          return (
            <div key={mandi.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span className="text-forest font-devanagari">
                  {mandi.name} {isBest && "⭐"}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      isPositive
                        ? "bg-green-100 text-green-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {mandi.trend} ₹
                  </span>
                  <span className="font-bold text-forest">
                    ₹{mandi.price.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
              <div className="w-full h-3 rounded-full bg-wheat overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${widthPct}%` }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className={`h-full rounded-full ${
                    isBest ? "bg-forest" : "bg-leaf/70"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
