"use client";

export default function SchemeCard({ schemes = [] }) {
  if (!schemes.length) return null;

  return (
    <div className="space-y-3">
      {schemes.map((scheme) => (
        <div
          key={scheme.id}
          className="rounded-2xl bg-white/90 border border-terracotta/25 p-4 sm:p-5 shadow-soft"
        >
          <div className="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b border-soil/15">
            <div>
              <h4 className="font-bold text-forest text-base sm:text-lg font-devanagari">
                🏛️ {scheme.nameHindi}
              </h4>
              <p className="text-xs text-earth/75">{scheme.nameEnglish}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-soil text-xs font-bold font-devanagari">
              {scheme.benefit}
            </span>
          </div>

          <p className="mt-2.5 text-sm text-earth leading-relaxed font-devanagari">
            {scheme.summaryHindi}
          </p>

          {/* Eligibility Checklist */}
          <div className="mt-3">
            <p className="text-xs font-bold uppercase tracking-wider text-forest mb-1.5">
              पात्रता • Eligibility Checklist
            </p>
            <ul className="space-y-1.5">
              {scheme.eligibility.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-earth font-devanagari"
                >
                  <span className="text-leaf font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 pt-2.5 border-t border-soil/10 text-xs font-semibold text-forest font-devanagari">
            📍 आवेदन कैसे करें: {scheme.howToApply}
          </div>
        </div>
      ))}
    </div>
  );
}
