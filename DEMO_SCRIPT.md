# 🎬 Fasal Saathi — Demo Video Script (2.5 Minutes)

**Hackathon:** Scaler × Wispr Flow — "India Runs on Voice"  
**Goal:** Show a warm, voice-first agricultural advisory experience powered by **Wispr Flow** + **Gemini** in real Indian languages.

---

## 0:00 – 0:25 | Landing Page & Problem Statement
- **Visual:** Open `https://fasal-saathi.vercel.app` (or `http://localhost:3000`) showing the full-screen farmland hero (`आपकी फसल, आपकी आवाज़ — Your Crop, Your Voice`).
- **Voiceover:**
  > "Over 70% of Indian farmers struggle with text-heavy, English-first agricultural apps. Typing in the middle of a field is hard — but speaking is natural. Meet **Fasal Saathi**, a voice-first krishi mitra built for India."
- **Action:** Scroll smoothly through *Problem → Features → How It Works*, then click **🌾 अभी शुरू करें — बात करें** to open `/assistant`.

---

## 0:25 – 1:10 | Speaking Hindi via Wispr Flow → Crop Advisory
- **Visual:** Show `/assistant` with the **Powered by Wispr Flow 🎙️** badge, warm farm background, and language selector (`हिंदी`, `मराठी`, `తెలుగు`, `தமிழ்`, `ଓଡ଼ିଆ`, `English`).
- **Action:** Click inside the Wispr Flow dictation box, hold the **Wispr Flow** hotkey (`Fn` / `Ctrl+Win`), and speak naturally:
  > *"मेरे गेहूं के पत्ते पीले पड़ रहे हैं, क्या करूं?"*
- **Voiceover:**
  > "Using **Wispr Flow**, farmers can speak naturally in Hindi, Hinglish, or regional languages — even switching mid-sentence — and Fasal Saathi transcribes it cleanly."
- **Result:** Show the `GrainLoader`, then the full-width **AdvisoryCard** sliding up with exact dosage advice (25 kg Urea / Propiconazole 200 ml in 200L water) and Speech Synthesis reading it aloud.

---

## 1:10 – 1:50 | Real-Time Mandi Prices & Weather Check
- **Action:** Tap the walkie-talkie mic button (or Wispr Flow) and ask:
  > *"आज लखनऊ मंडी में गेहूं का भाव क्या है?"*
- **Result:** Show the inline **MandiCard** comparing Lucknow (₹2,450/qtl), Barabanki (₹2,410/qtl), and Kanpur (₹2,380/qtl) with the visual bar chart.
- **Action (Optional quick follow-up):** Ask *"क्या अगले 3 दिन बारिश होगी?"* to show the **WeatherCard** warning against spraying before rain.

---

## 1:50 – 2:30 | Farmer Dashboard & Proactive Alerts
- **Action:** Click **मेरी खेती (Dashboard)** in the navbar.
- **Visual:** Show:
  1. **AlertBanner** (PM-KISAN e-KYC deadline & Yellow Rust alert)
  2. **Quick Action** buttons (*Mandi Bhav*, *Mausam*, *Sarkari Yojana*, *Fasal Salah*)
  3. **Query History Timeline** (with ★ bookmarking and 🔈 audio replay)
  4. **Crop Calendar** for this month's farming tasks
- **Closing Voiceover:**
  > "No chat bubbles, no dark techy UI, no typing required. Just warm, accessible voice advice in the farmer's own language. Built with Next.js 14, Wispr Flow, Gemini, and Firebase — **Fasal Saathi: आपकी फसल, आपकी आवाज़**."
