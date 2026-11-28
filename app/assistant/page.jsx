"use client";

import { useState, useCallback, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LanguageSelector, { SUPPORTED_LANGUAGES } from "@/components/LanguageSelector";
import VoiceVisualizer from "@/components/VoiceVisualizer";
import AdvisoryCard from "@/components/AdvisoryCard";
import WisprFlowBadge from "@/components/WisprFlowBadge";
import MandiCard from "@/components/MandiCard";
import WeatherCard from "@/components/WeatherCard";
import SchemeCard from "@/components/SchemeCard";
import AlertBanner from "@/components/AlertBanner";
import GrainLoader from "@/components/GrainLoader";
import { saveQueryToHistory } from "@/lib/firebase";
import { useVoice } from "@/hooks/useVoice";
import { useAppLanguage } from "@/context/LanguageContext";
import {
  INPUT_MODES,
  normalizeWisprTranscript,
  detectCodeSwitching,
} from "@/lib/wisprFlow";

const SAMPLE_PROMPTS = [
  { label: "🌾 गेहूं में पीला रतुआ", text: "मेरे गेहूं के पत्ते पीले पड़ रहे हैं, क्या करूं?" },
  { label: "📊 आज गेहूं मंडी भाव", text: "आज लखनऊ मंडी में गेहूं का भाव क्या है?" },
  { label: "☁️ मौसम और छिड़काव", text: "क्या अगले 3 दिन बारिश होगी? दवाई छिड़कूं?" },
  { label: "🏛️ PM-KISAN योजना", text: "PM-KISAN योजना में कितना पैसा मिलता है?" },
];

function AssistantContent() {
  const searchParams = useSearchParams();
  const initialQueryTriggeredRef = useRef(false);
  const { language: selectedLang, setLanguage: setSelectedLang } = useAppLanguage();
  const [advisories, setAdvisories] = useState([]);
  const [inputMode, setInputMode] = useState(INPUT_MODES.WISPR_FLOW);
  const [dictatedText, setDictatedText] = useState("");
  const wisprInputRef = useRef(null);

  const {
    voiceState,
    setVoiceState,
    transcript,
    interimTranscript,
    error,
    noiseWarning,
    isSupported,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    clearError,
  } = useVoice(selectedLang);

  const currentLangObj =
    SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang) || SUPPORTED_LANGUAGES[0];

  const processQuery = useCallback(
    async (queryText) => {
      if (!queryText?.trim()) {
        setVoiceState("idle");
        return;
      }
      setVoiceState("processing");

      try {
        const res = await fetch("/api/advisory", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            transcript: queryText,
            language: selectedLang,
            history: advisories.slice(0, 6).reverse(),
          }),
        });

        const data = await res.json();
        const reply =
          data.text ||
          "माफ़ कीजिए, अभी सलाह लाने में दिक्कत हुई। कृपया फिर से पूछें।";
        const category = data.category || "crop_advisory";

        let extraContent = null;
        if (category === "mandi_price") {
          const mandiRes = await fetch(
            `/api/mandi?q=${encodeURIComponent(queryText)}`
          );
          if (mandiRes.ok) {
            const mandiData = await mandiRes.json();
            extraContent = <MandiCard data={mandiData} />;
          }
        } else if (category === "weather") {
          const weatherRes = await fetch("/api/weather?city=Lucknow");
          if (weatherRes.ok) {
            const weatherData = await weatherRes.json();
            extraContent = <WeatherCard data={weatherData} />;
          }
        } else if (category === "scheme_info") {
          const schemeRes = await fetch(
            `/api/schemes?q=${encodeURIComponent(queryText)}`
          );
          if (schemeRes.ok) {
            const schemeData = await schemeRes.json();
            extraContent = <SchemeCard schemes={schemeData.schemes} />;
          }
        }

        const newEntry = {
          id: Date.now(),
          query: queryText,
          response: reply,
          category,
          language: selectedLang,
          confidence: data.confidence || 0.9,
          extraContent,
          timestamp: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };

        setAdvisories((prev) => [newEntry, ...prev]);
        saveQueryToHistory({
          id: newEntry.id,
          query: queryText,
          response: reply,
          category,
          language: selectedLang,
          timestamp: newEntry.timestamp,
        });
        speak(reply, selectedLang);
      } catch (err) {
        const fallbackReply =
          "नेटवर्क कमज़ोर है। कृपया दोबारा बोलें या कुछ देर बाद प्रयास करें।";
        setAdvisories((prev) => [
          {
            id: Date.now(),
            query: queryText,
            response: fallbackReply,
            category: "general",
            language: selectedLang,
            timestamp: new Date().toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
          ...prev,
        ]);
        setVoiceState("idle");
      }
    },
    [selectedLang, advisories, setVoiceState, speak]
  );

  const handleToggleTalk = () => {
    if (voiceState === "listening") {
      stopListening();
    } else if (voiceState === "speaking") {
      stopSpeaking();
    } else if (voiceState === "idle") {
      if (inputMode === INPUT_MODES.WISPR_FLOW && !isSupported) {
        wisprInputRef.current?.focus();
        return;
      }
      startListening((finalText) => {
        processQuery(finalText);
      });
    }
  };

  const handleWisprSubmit = (e) => {
    e?.preventDefault();
    const cleaned = normalizeWisprTranscript(dictatedText);
    if (!cleaned) return;
    setDictatedText("");
    processQuery(cleaned);
  };

  const handleModeSwitch = (mode) => {
    clearError();
    if (mode === INPUT_MODES.WEB_SPEECH && !isSupported) {
      setInputMode(INPUT_MODES.MANUAL);
      return;
    }
    setInputMode(mode);
    if (mode === INPUT_MODES.WISPR_FLOW) {
      setTimeout(() => wisprInputRef.current?.focus(), 80);
    }
  };

  const liveDisplayText = interimTranscript || transcript;

  useEffect(() => {
    const q = searchParams.get("q");
    if (q && !initialQueryTriggeredRef.current) {
      initialQueryTriggeredRef.current = true;
      processQuery(q);
    }
  }, [searchParams, processQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-cream relative">
      {/* Subtle blurred farm background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 opacity-20 pointer-events-none bg-cover bg-center blur-sm"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=60')",
        }}
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col items-center gap-6">
          {/* Greeting Header */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest font-devanagari">
              {currentLangObj.greeting}
            </h1>
            <p className="mt-1.5 text-sm text-earth/80">
              Press the mic button and speak naturally — like talking to a krishi mitra.
            </p>
          </motion.div>

          {/* Proactive Alert Banner */}
          <AlertBanner />

          {/* Wispr Flow Primary Engine Badge */}
          <WisprFlowBadge activeMode={inputMode} onSwitchMode={handleModeSwitch} />

          {/* Language Selector */}
          <LanguageSelector
            selectedLang={selectedLang}
            onSelect={(code) => {
              clearError();
              setSelectedLang(code);
            }}
          />

          {/* Walkie-Talkie Voice Console */}
          <div className="w-full rounded-3xl bg-cream/95 border border-soil/20 shadow-warm p-6 sm:p-8 flex flex-col items-center text-center">
            {/* Wispr Flow Dictation Instruction & Large Input */}
            <div className="w-full mb-5 rounded-2xl bg-wheat/70 border border-forest/20 p-4 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <p className="text-xs sm:text-sm font-bold text-forest flex items-center gap-1.5">
                  <span>🎙️</span>
                  <span className="font-devanagari">
                    Wispr Flow से बोलकर लिखें — या नीचे माइक बटन दबाएँ
                  </span>
                </p>
                {detectCodeSwitching(dictatedText) && (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-leaf text-cream">
                    Mixed Language Detected
                  </span>
                )}
              </div>
              <p className="text-xs text-earth/85 mb-3">
                Click inside the box below, hold your <strong>Wispr Flow</strong> hotkey (
                <kbd className="px-1.5 py-0.5 rounded bg-cream border border-soil/20 text-[11px] font-mono">
                  Fn
                </kbd>{" "}
                or{" "}
                <kbd className="px-1.5 py-0.5 rounded bg-cream border border-soil/20 text-[11px] font-mono">
                  Ctrl+Win
                </kbd>
                ), and speak naturally in Hindi, Hinglish, or any Indian language.
              </p>
              <form onSubmit={handleWisprSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <textarea
                  ref={wisprInputRef}
                  rows={2}
                  value={dictatedText}
                  onChange={(e) => setDictatedText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleWisprSubmit();
                    }
                  }}
                  placeholder="यहाँ क्लिक करें और Wispr Flow से बोलें... (जैसे: गेहूं में पीला रतुआ लग गया है)"
                  className="flex-1 w-full rounded-xl bg-cream border-2 border-soil/25 focus:border-forest px-4 py-3 text-base text-forest placeholder:text-earth/50 font-devanagari resize-none"
                />
                <button
                  type="submit"
                  disabled={!dictatedText.trim() || voiceState === "processing"}
                  className="sm:w-36 min-h-[52px] px-5 py-3 rounded-xl bg-forest hover:bg-leaf disabled:opacity-50 text-cream font-bold text-base shadow-soft transition-colors font-devanagari"
                >
                  सलाह लें →
                </button>
              </form>
            </div>
            {/* Large Circular Talk Button */}
            <div className="relative flex items-center justify-center my-3">
              {voiceState === "idle" && (
                <motion.span
                  className="absolute w-36 h-36 rounded-full border-2 border-forest/25"
                  animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.15, 0.55] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              {voiceState === "listening" && (
                <>
                  <motion.span
                    className="absolute w-36 h-36 rounded-full bg-leaf/25"
                    animate={{ scale: [1, 1.35, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                  />
                  <motion.span
                    className="absolute w-44 h-44 rounded-full bg-soil/15"
                    animate={{ scale: [1, 1.45, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  />
                </>
              )}

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={handleToggleTalk}
                disabled={voiceState === "processing"}
                className={`relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center shadow-warm transition-colors border-4 ${
                  voiceState === "listening"
                    ? "bg-terracotta text-cream border-wheat"
                    : voiceState === "processing"
                    ? "bg-soil text-cream border-wheat cursor-wait"
                    : voiceState === "speaking"
                    ? "bg-leaf text-cream border-wheat"
                    : "bg-forest hover:bg-leaf text-cream border-wheat"
                }`}
                aria-label={voiceState === "listening" ? "Stop talking" : "Start talking"}
              >
                <span className="text-4xl sm:text-5xl mb-1">
                  {voiceState === "listening"
                    ? "⏹️"
                    : voiceState === "processing"
                    ? "🌾"
                    : voiceState === "speaking"
                    ? "🔊"
                    : "🎙️"}
                </span>
                <span className="text-xs sm:text-sm font-bold font-devanagari">
                  {voiceState === "listening"
                    ? "रोकें (Stop)"
                    : voiceState === "processing"
                    ? "सोच रहा हूँ..."
                    : voiceState === "speaking"
                    ? "बोल रहा हूँ (चुप)"
                    : "बोलें (Talk)"}
                </span>
              </motion.button>
            </div>

            {/* Waveform Visualizer */}
            <VoiceVisualizer
              active={voiceState === "listening" || voiceState === "speaking"}
              mode={voiceState}
            />

            {/* Status / Real-Time Transcript */}
            <div className="mt-2 min-h-[2.75rem] flex flex-col items-center justify-center gap-1">
              {voiceState === "listening" ? (
                <p className="text-base sm:text-lg font-semibold text-forest font-devanagari">
                  {liveDisplayText || "फसल साथी सुन रहा है... अपनी बात बोलें"}
                </p>
              ) : voiceState === "processing" ? (
                <p className="text-base font-semibold text-soil font-devanagari animate-pulse">
                  फसल साथी आपकी बात समझ रहा है...
                </p>
              ) : voiceState === "speaking" ? (
                <p className="text-base font-semibold text-leaf font-devanagari">
                  फसल साथी जवाब दे रहा है... (रोकने के लिए दबाएँ)
                </p>
              ) : (
                <p className="text-sm text-earth/80 font-devanagari">
                  बटन दबाएँ और अपनी फसल, मौसम या मंडी का सवाल पूछें
                </p>
              )}

              {noiseWarning && (
                <p className="text-xs font-semibold text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
                  ⚠️ {noiseWarning}
                </p>
              )}

              {error && (
                <p className="text-xs sm:text-sm font-semibold text-red-700 bg-red-50 border border-red-200 px-4 py-2 rounded-xl mt-1 font-devanagari">
                  ⚠️ {error}
                </p>
              )}
            </div>

            {/* Quick Sample Prompts */}
            <div className="mt-5 w-full pt-4 border-t border-soil/15">
              <p className="text-xs font-bold uppercase tracking-wider text-earth/70 mb-2.5">
                उदाहरण सवाल • Try Asking
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {SAMPLE_PROMPTS.map((item) => (
                  <button
                    key={item.text}
                    type="button"
                    onClick={() => processQuery(item.text)}
                    className="px-3.5 py-2 rounded-full bg-wheat/70 hover:bg-wheat text-forest text-xs sm:text-sm font-semibold transition-colors font-devanagari"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Full-width Advisory Cards (NO chat bubbles) */}
          <section
            className="w-full space-y-4"
            aria-label="Advisory Responses"
            aria-live="polite"
          >
            {voiceState === "processing" && <GrainLoader />}
            <AnimatePresence>
              {advisories.map((entry) => (
                <AdvisoryCard
                  key={entry.id}
                  entry={entry}
                  onSpeak={speak}
                  isSpeaking={voiceState === "speaking"}
                />
              ))}
            </AnimatePresence>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default function AssistantPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream p-8 flex items-center justify-center"><GrainLoader /></div>}>
      <AssistantContent />
    </Suspense>
  );
}
