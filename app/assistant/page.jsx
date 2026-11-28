"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LanguageSelector, { SUPPORTED_LANGUAGES } from "@/components/LanguageSelector";
import VoiceVisualizer from "@/components/VoiceVisualizer";
import AdvisoryCard from "@/components/AdvisoryCard";

const SAMPLE_PROMPTS = [
  { label: "🌾 गेहूं में पीला रतुआ", text: "मेरे गेहूं के पत्ते पीले पड़ रहे हैं, क्या करूं?" },
  { label: "📊 आज गेहूं मंडी भाव", text: "आज लखनऊ मंडी में गेहूं का भाव क्या है?" },
  { label: "☁️ मौसम और छिड़काव", text: "क्या अगले 3 दिन बारिश होगी? दवाई छिड़कूं?" },
  { label: "🏛️ PM-KISAN योजना", text: "PM-KISAN योजना में कितना पैसा मिलता है?" },
];

export default function AssistantPage() {
  const [selectedLang, setSelectedLang] = useState("hi-IN");
  const [voiceState, setVoiceState] = useState("idle"); // idle | listening | processing | speaking
  const [transcript, setTranscript] = useState("");
  const [advisories, setAdvisories] = useState([]);

  const currentLangObj =
    SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang) || SUPPORTED_LANGUAGES[0];

  const handleToggleTalk = () => {
    if (voiceState === "idle") {
      setVoiceState("listening");
      setTranscript("सुन रहा हूँ... अपनी फसल के बारे में बोलें");
    } else if (voiceState === "listening") {
      setVoiceState("processing");
      setTimeout(() => {
        const sampleQuery = transcript.includes("सुन रहा हूँ")
          ? "मेरे गेहूं के पत्ते पीले पड़ रहे हैं, क्या करूं?"
          : transcript;
        const newEntry = {
          id: Date.now(),
          query: sampleQuery,
          response:
            "गेहूं में पीला रतुआ या नाइट्रोजन की कमी हो सकती है। 1 एकड़ में 25 किलो यूरिया और प्रोपिकोनाज़ोल 200 मिली को 200 लीटर पानी में मिलाकर छिड़काव करें। क्या आपको और कोई मदद चाहिए?",
          category: "crop_advisory",
          language: selectedLang,
          timestamp: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setAdvisories((prev) => [newEntry, ...prev]);
        setTranscript("");
        setVoiceState("idle");
      }, 900);
    }
  };

  const handleSampleClick = (text) => {
    setVoiceState("processing");
    setTimeout(() => {
      const newEntry = {
        id: Date.now(),
        query: text,
        response:
          "आपका सवाल मिल गया है। अगली चरण में हम लाइव Gemini और मंडी/मौसम API से सटीक जवाब जोड़ रहे हैं।",
        category: "crop_advisory",
        language: selectedLang,
        timestamp: new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setAdvisories((prev) => [newEntry, ...prev]);
      setVoiceState("idle");
    }, 600);
  };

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

          {/* Language Selector */}
          <LanguageSelector
            selectedLang={selectedLang}
            onSelect={(code) => setSelectedLang(code)}
          />

          {/* Walkie-Talkie Voice Console */}
          <div className="w-full rounded-3xl bg-cream/95 border border-soil/20 shadow-warm p-6 sm:p-8 flex flex-col items-center text-center">
            {/* Large Circular Talk Button */}
            <div className="relative flex items-center justify-center my-3">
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
                    : "bg-forest hover:bg-leaf text-cream border-wheat"
                }`}
                aria-label={voiceState === "listening" ? "Stop talking" : "Start talking"}
              >
                <span className="text-4xl sm:text-5xl mb-1">
                  {voiceState === "listening"
                    ? "⏹️"
                    : voiceState === "processing"
                    ? "🌾"
                    : "🎙️"}
                </span>
                <span className="text-xs sm:text-sm font-bold font-devanagari">
                  {voiceState === "listening"
                    ? "रोकें (Stop)"
                    : voiceState === "processing"
                    ? "सोच रहा हूँ..."
                    : "बोलें (Talk)"}
                </span>
              </motion.button>
            </div>

            {/* Waveform Visualizer */}
            <VoiceVisualizer
              active={voiceState === "listening" || voiceState === "speaking"}
              mode={voiceState}
            />

            {/* Status / Live Transcript */}
            <div className="mt-2 min-h-[2.5rem] flex items-center justify-center">
              {voiceState === "listening" ? (
                <p className="text-base sm:text-lg font-semibold text-forest font-devanagari">
                  {transcript || "फसल साथी सुन रहा है..."}
                </p>
              ) : voiceState === "processing" ? (
                <p className="text-base font-semibold text-soil font-devanagari animate-pulse">
                  फसल साथी आपकी बात समझ रहा है...
                </p>
              ) : (
                <p className="text-sm text-earth/80 font-devanagari">
                  बटन दबाएँ और अपनी फसल, मौसम या मंडी का सवाल पूछें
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
                    onClick={() => handleSampleClick(item.text)}
                    className="px-3.5 py-2 rounded-full bg-wheat/70 hover:bg-wheat text-forest text-xs sm:text-sm font-semibold transition-colors font-devanagari"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Full-width Advisory Cards (NO chat bubbles) */}
          <section className="w-full space-y-4" aria-label="Advisory Responses">
            <AnimatePresence>
              {advisories.map((entry) => (
                <AdvisoryCard key={entry.id} entry={entry} />
              ))}
            </AnimatePresence>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
