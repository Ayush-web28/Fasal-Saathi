"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QueryTimeline from "@/components/QueryTimeline";
import CropCalendar from "@/components/CropCalendar";
import AlertBanner from "@/components/AlertBanner";
import { loadQueryHistory, toggleQueryBookmark } from "@/lib/firebase";
import { speak } from "@/lib/voice";

const QUICK_ACTIONS = [
  {
    icon: "📊",
    hindi: "मंडी भाव",
    english: "Mandi Bhav",
    prompt: "आज गेहूं का मंडी भाव क्या है?",
    bg: "bg-amber-50 border-soil/25",
  },
  {
    icon: "☁️",
    hindi: "मौसम",
    english: "Mausam",
    prompt: "अगले 3 दिन का मौसम कैसा रहेगा?",
    bg: "bg-sky-50 border-sky-700/20",
  },
  {
    icon: "🏛️",
    hindi: "सरकारी योजना",
    english: "Sarkari Yojana",
    prompt: "PM-KISAN और फसल बीमा योजना की जानकारी दें",
    bg: "bg-orange-50 border-terracotta/25",
  },
  {
    icon: "🌾",
    hindi: "फसल सलाह",
    english: "Fasal Salah",
    prompt: "गेहूं के पत्ते पीले पड़ रहे हैं",
    bg: "bg-green-50 border-leaf/25",
  },
];

export default function DashboardPage() {
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("all"); // all | saved
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    loadQueryHistory().then((items) => {
      if (mounted) {
        setHistory(items);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleToggleBookmark = async (id, nextState) => {
    const updated = await toggleQueryBookmark(id, nextState);
    setHistory(updated);
  };

  const displayedItems =
    activeTab === "saved" ? history.filter((i) => i.bookmarked) : history;

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Proactive Alerts */}
        <AlertBanner />

        {/* Regional Crop Hero Banner */}
        <section className="relative rounded-3xl overflow-hidden shadow-warm bg-forest text-cream">
          <img
            src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1400&q=75"
            alt="Indian agricultural farmland"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-cream/20 text-wheat text-xs font-bold uppercase tracking-wider mb-2">
                मेरा किसान डैशबोर्ड • Farmer Dashboard
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-devanagari">
                नमस्ते किसान भाई! 🌾
              </h1>
              <p className="text-sm sm:text-base text-wheat/90 mt-1 font-devanagari">
                आपके पिछले सवाल, सहेजी गई सलाह और इस महीने के खेती के काम यहाँ देखें।
              </p>
            </div>
            <Link
              href="/assistant"
              className="shrink-0 px-6 py-3.5 rounded-full bg-cream text-forest hover:bg-wheat font-bold text-base shadow-warm transition-colors flex items-center gap-2 min-h-[52px] font-devanagari"
            >
              <span>🎙️</span>
              <span>नया सवाल पूछें</span>
            </Link>
          </div>
        </section>

        {/* Quick Action Buttons */}
        <section aria-label="Quick Actions">
          <h2 className="text-lg font-extrabold text-forest font-devanagari mb-3">
            तुरंत मदद • Quick Actions
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {QUICK_ACTIONS.map((action) => (
              <Link
                key={action.english}
                href={`/assistant?q=${encodeURIComponent(action.prompt)}`}
                className={`p-4 sm:p-5 rounded-2xl border shadow-soft hover:shadow-warm transition-all flex flex-col items-center text-center min-h-[112px] justify-center ${action.bg}`}
              >
                <span className="text-3xl mb-2">{action.icon}</span>
                <span className="font-bold text-forest text-base font-devanagari">
                  {action.hindi}
                </span>
                <span className="text-xs font-semibold text-earth/75 mt-0.5">
                  {action.english}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Main Grid: Query Timeline + Crop Calendar */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Timeline & Bookmarks */}
          <section className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-forest font-devanagari">
                📜 सवालों का इतिहास • Query History
              </h2>
              <div className="flex items-center gap-1.5 bg-wheat/70 p-1 rounded-full">
                <button
                  type="button"
                  onClick={() => setActiveTab("all")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    activeTab === "all"
                      ? "bg-forest text-cream"
                      : "text-forest hover:bg-wheat"
                  }`}
                >
                  सभी ({history.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("saved")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    activeTab === "saved"
                      ? "bg-forest text-cream"
                      : "text-forest hover:bg-wheat"
                  }`}
                >
                  ★ सहेजे गए ({history.filter((i) => i.bookmarked).length})
                </button>
              </div>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-28 rounded-2xl bg-wheat/60 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <QueryTimeline
                items={displayedItems}
                onToggleBookmark={handleToggleBookmark}
                onSpeak={(text, lang) => speak(text, lang || "hi-IN")}
              />
            )}
          </section>

          {/* Crop Calendar */}
          <section className="lg:col-span-5">
            <CropCalendar />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
