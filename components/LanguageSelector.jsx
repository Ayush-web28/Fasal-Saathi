"use client";

export const SUPPORTED_LANGUAGES = [
  { code: "en-IN", name: "English", label: "English", greeting: "Namaste! Tell me about your crop 🌾" },
  { code: "hi-IN", name: "हिंदी", label: "Hindi", greeting: "नमस्ते! अपनी फसल के बारे में बताइए 🌾" },
  { code: "mr-IN", name: "मराठी", label: "Marathi", greeting: "नमस्कार! तुमच्या पिकाबद्दल सांगा 🌾" },
  { code: "te-IN", name: "తెలుగు", label: "Telugu", greeting: "నమస్తే! మీ పంట గురించి చెప్పండి 🌾" },
  { code: "ta-IN", name: "தமிழ்", label: "Tamil", greeting: "வணக்கம்! உங்கள் பயிர் பற்றி சொல்லுங்கள் 🌾" },
  { code: "or-IN", name: "ଓଡ଼ିଆ", label: "Odia", greeting: "ନମସ୍କାର! ଆପଣଙ୍କ ଫସଲ ବିଷୟରେ କୁହନ୍ତୁ 🌾" },
];

export default function LanguageSelector({ selectedLang, onSelect }) {
  return (
    <div className="w-full">
      <p className="text-xs font-bold uppercase tracking-wider text-earth/75 mb-2 text-center">
        Choose Language • भाषा चुनें
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {SUPPORTED_LANGUAGES.map((lang) => {
          const isSelected = selectedLang === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => onSelect(lang.code)}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all min-h-[44px] flex items-center gap-1.5 ${
                isSelected
                  ? "bg-forest text-cream shadow-warm scale-105"
                  : "bg-cream/90 text-forest border border-soil/20 hover:bg-wheat"
              }`}
              aria-pressed={isSelected}
            >
              <span className="font-devanagari">{lang.name}</span>
              {lang.name !== lang.label && (
                <span className="text-[11px] opacity-75">({lang.label})</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
