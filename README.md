# 🌾 Fasal Saathi — आपकी फसल, आपकी आवाज़ (Your Crop, Your Voice)

> Voice-first agricultural advisory web app for Indian farmers. Built for the **Scaler × Wispr Flow "India Runs on Voice"** hackathon.

---

## 🧩 Problem & Solution

- **Problem:** Over 70% of Indian farmers struggle with text-heavy, English-first agricultural portals. Typing on small screens with rough hands in bright sunlight is impractical.
- **Solution:** **Fasal Saathi** replaces typing with a warm, walkie-talkie style voice interface in **6 Indian languages** (`हिंदी`, `मराठी`, `తెలుగు`, `தமிழ்`, `ଓଡ଼ିଆ`, `English`) powered by **Wispr Flow** and **Google Gemini**.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    Farmer["👨‍🌾 Farmer Voice"] --> WF["🎙️ Wispr Flow (Primary)"]
    Farmer --> WS["🌐 Web Speech API (Fallback)"]
    WF --> UI["📱 /assistant (Next.js 14)"]
    WS --> UI
    UI --> API["⚡ /api/advisory (Gemini + Intent)"]
    API -->|crop_advisory| Adv["🌾 Crop Doctor Advice"]
    API -->|mandi_price| Mandi["📊 /api/mandi (MandiCard)"]
    API -->|weather| Weather["☁️ /api/weather (OpenWeatherMap)"]
    API -->|scheme_info| Scheme["🏛️ /api/schemes (SchemeCard)"]
    UI --> TTS["🔊 Speech Synthesis Output"]
    UI --> DB["🔥 Firebase Firestore (History & Bookmarks)"]
```

---

## 🚀 Tech Stack

- **Frontend:** Next.js 14 (App Router), Tailwind CSS, Framer Motion
- **Voice Input:** Wispr Flow (Primary) → Web Speech API (Fallback) → Large Devanagari Input
- **Voice Output:** Web Speech Synthesis API (`hi-IN`, `mr-IN`, `te-IN`, `ta-IN`, `or-IN`, `en-IN`)
- **AI / NLP:** Google Gemini API (`@google/generative-ai`) with session memory & intent classification
- **Data APIs:** OpenWeatherMap API, Mandi Commodity Prices, Govt Schemes (PM-KISAN, PMFBY, SHC, KCC)
- **Database & Auth:** Firebase Firestore + Anonymous Auth (with `localStorage` offline fallback)
- **Deployment:** Vercel

---

## 🎙️ Wispr Flow Integration

Fasal Saathi uses **Wispr Flow** as the primary voice-to-text engine with a 3-tier fallback chain:
1. **Wispr Flow (Primary):** Auto-focused dictation console designed for Wispr Flow's OS-level dictation (`Fn` / `Ctrl+Win`), supporting natural Hindi/English code-switching.
2. **Web Speech API (Fallback):** Browser-native `SpeechRecognition` in 6 Indian languages (`lib/voice.js`, `hooks/useVoice.js`).
3. **Manual Input (Always Available):** Large touch-friendly Devanagari input field.

See [lib/wisprFlow.js](./lib/wisprFlow.js) and [components/WisprFlowBadge.jsx](./components/WisprFlowBadge.jsx).

---

## 📡 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/advisory` | `POST` | Receives `{ transcript, language, history }`, classifies intent (`crop_advisory`, `mandi_price`, `weather`, `scheme_info`), and returns simple rural-language advice via Gemini (with offline fallback). |
| `/api/mandi` | `GET` | Accepts `?q=<crop>`, returns nearest mandi prices (min/max/modal) and best-rate recommendation. |
| `/api/weather` | `GET` | Accepts `?city=<city>`, fetches 3-day OpenWeatherMap forecast and generates farm-specific spraying advice. |
| `/api/schemes` | `GET` | Accepts `?q=<topic>`, returns PM-KISAN, PMFBY, Soil Health Card, and KCC eligibility + proactive alerts. |

---

## 📦 Local Setup

```bash
git clone https://github.com/Ayush-web28/Fasal-Saathi.git
cd Fasal-Saathi
npm install
cp .env.example .env.local
# Add your GEMINI_API_KEY, OPENWEATHER_API_KEY, and Firebase keys in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## ☁️ Vercel Deployment

1. Import `Ayush-web28/Fasal-Saathi` into [Vercel](https://vercel.com/new).
2. Add environment variables from `.env.example` in Vercel Project Settings → Environment Variables.
3. Deploy — Next.js 14 App Router and `/api/*` serverless routes deploy automatically.

---

## 🎬 Demo Script
See [DEMO_SCRIPT.md](./DEMO_SCRIPT.md) for the complete 2.5-minute hackathon walkthrough script.
