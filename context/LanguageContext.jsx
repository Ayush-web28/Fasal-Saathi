"use client";

import { createContext, useContext, useState, useEffect } from "react";

export const APP_LANGUAGES = [
  { code: "en-IN", name: "English", native: "English", greeting: "Namaste! Tell me about your crop 🌾" },
  { code: "hi-IN", name: "Hindi", native: "हिंदी", greeting: "नमस्ते! अपनी फसल के बारे में बताइए 🌾" },
  { code: "mr-IN", name: "Marathi", native: "मराठी", greeting: "नमस्कार! तुमच्या पिकाबद्दल सांगा 🌾" },
  { code: "te-IN", name: "Telugu", native: "తెలుగు", greeting: "నమస్తే! మీ పంట గురించి చెప్పండి 🌾" },
  { code: "ta-IN", name: "Tamil", native: "தமிழ்", greeting: "வணக்கம்! உங்கள் பயிர் பற்றி சொல்லுங்கள் 🌾" },
  { code: "or-IN", name: "Odia", native: "ଓଡ଼ିଆ", greeting: "ନମସ୍କାର! ଆପଣଙ୍କ ଫସଲ ବିଷୟରେ କୁହନ୍ତୁ 🌾" },
];

const LanguageContext = createContext({
  language: "en-IN",
  setLanguage: () => {},
  isEnglish: true,
});

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState("en-IN");

  useEffect(() => {
    const saved = localStorage.getItem("fasal_saathi_lang");
    if (saved && APP_LANGUAGES.some((l) => l.code === saved)) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (code) => {
    setLanguageState(code);
    if (typeof window !== "undefined") {
      localStorage.setItem("fasal_saathi_lang", code);
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        isEnglish: language === "en-IN",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useAppLanguage() {
  return useContext(LanguageContext);
}
