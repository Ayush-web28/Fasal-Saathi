# 🌾 Fasal Saathi — Your Crop, Your Voice

> **आपकी फसल, आपकी आवाज़**

Voice-first agricultural advisory web app for Indian farmers. Built for the **Scaler × Wispr Flow "India Runs on Voice"** hackathon.

## 🚀 Tech Stack
- **Frontend:** Next.js 14 (App Router), Tailwind CSS, Framer Motion
- **Voice:** Wispr Flow + Web Speech API (Recognition & Synthesis)
- **AI:** Google Gemini API (Multilingual Crop Advisory & Intent Classification)
- **Data:** OpenWeatherMap API, Mandi Prices (data.gov.in / Agmarknet)
- **Database & Auth:** Firebase (Firestore + Anonymous/Phone Auth)
- **Deployment:** Vercel

## 📦 Setup Instructions

```bash
git clone https://github.com/Ayush-web28/Fasal-Saathi.git
cd Fasal-Saathi
npm install
cp .env.example .env.local
# Fill in your API keys in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎙️ Wispr Flow Integration
Fasal Saathi uses **Wispr Flow** as the primary voice-to-text engine with a resilient 3-tier fallback chain:
1. **Wispr Flow (Primary):** Farmers speak naturally (including mid-sentence Hindi/English code-switching) into the auto-focused dictation console using Wispr Flow's OS-level dictation (`Fn` / `Ctrl+Win`).
2. **Web Speech API (Fallback):** Browser-native `SpeechRecognition` supporting `hi-IN`, `mr-IN`, `te-IN`, `ta-IN`, `or-IN`, and `en-IN`.
3. **Manual Input (Always Available):** Large touch-friendly Devanagari input field.

## 🌐 Core Features
- 🎙️ Voice-first interface in 6 Indian languages (Hindi, Marathi, Telugu, Tamil, Odia, English)
- 🌾 AI-powered crop advisory with exact fertilizer & pesticide dosages
- 📊 Real-time mandi price comparisons
- ☁️ Farm-specific weather forecasts & spray guidance
- 🏛️ Government schemes info (PM-KISAN, PMFBY, Soil Health Card, KCC)
- 📱 Mobile-first & optimized for 2G/3G networks
