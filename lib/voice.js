"use client";

export const VOICE_LANGS = ["hi-IN", "mr-IN", "te-IN", "ta-IN", "or-IN", "en-IN"];

let activeRecognition = null;

export function isSpeechRecognitionSupported() {
  if (typeof window === "undefined") return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isSpeechSynthesisSupported() {
  if (typeof window === "undefined") return false;
  return Boolean(window.speechSynthesis);
}

/**
 * Starts Web Speech API recognition in the given Indian language.
 * Returns a controller or null if unsupported.
 */
export function startListening(lang = "hi-IN", callbacks = {}) {
  const {
    onStart,
    onResult,
    onError,
    onEnd,
    onLowConfidence,
  } = callbacks;

  if (!isSpeechRecognitionSupported()) {
    onError?.({
      code: "not-supported",
      message:
        "आपका ब्राउज़र सीधे माइक सपोर्ट नहीं करता। नीचे Wispr Flow या टेक्स्ट बॉक्स का उपयोग करें।",
    });
    return null;
  }

  // Stop any previous instance cleanly
  if (activeRecognition) {
    try {
      activeRecognition.abort();
    } catch (_) {}
    activeRecognition = null;
  }

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.lang = VOICE_LANGS.includes(lang) ? lang : "hi-IN";
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    onStart?.();
  };

  recognition.onresult = (event) => {
    let interim = "";
    let finalText = "";
    let lowConfidence = false;

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      const text = result[0]?.transcript || "";
      const confidence = result[0]?.confidence;

      if (result.isFinal) {
        finalText += text;
        if (typeof confidence === "number" && confidence > 0 && confidence < 0.55) {
          lowConfidence = true;
        }
      } else {
        interim += text;
      }
    }

    if (lowConfidence) {
      onLowConfidence?.("थोड़ा पास आकर साफ़ बोलिए — Please come closer and speak");
    }

    onResult?.({
      interim: interim.trim(),
      finalText: finalText.trim(),
      isFinal: Boolean(finalText.trim()),
    });
  };

  recognition.onerror = (event) => {
    const errCode = event.error || "unknown";
    let friendlyMessage = "आवाज़ समझने में दिक्कत हुई। कृपया फिर से बोलें।";

    if (errCode === "not-allowed" || errCode === "service-not-allowed") {
      friendlyMessage =
        "माइक की अनुमति नहीं मिली। कृपया ब्राउज़र में Microphone की अनुमति दें।";
    } else if (errCode === "no-speech") {
      friendlyMessage =
        "कोई आवाज़ सुनाई नहीं दी। माइक के थोड़ा पास आकर बोलें।";
    } else if (errCode === "network") {
      friendlyMessage =
        "नेटवर्क कमज़ोर है। नीचे टेक्स्ट बॉक्स या Wispr Flow से बोलकर लिखें।";
    } else if (errCode === "audio-capture") {
      friendlyMessage = "माइक्रोफ़ोन नहीं मिला। कृपया अपना माइक जाँचें।";
    }

    onError?.({ code: errCode, message: friendlyMessage });
  };

  recognition.onend = () => {
    activeRecognition = null;
    onEnd?.();
  };

  activeRecognition = recognition;
  try {
    recognition.start();
  } catch (err) {
    onError?.({
      code: "start-failed",
      message: "माइक शुरू नहीं हो सका। कृपया दोबारा कोशिश करें।",
    });
  }

  return recognition;
}

export function stopListening() {
  if (activeRecognition) {
    try {
      activeRecognition.stop();
    } catch (_) {}
    activeRecognition = null;
  }
}

export function stopSpeaking() {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Speaks the given text using Speech Synthesis API in the selected Indian language.
 */
export function speak(text, lang = "hi-IN", callbacks = {}) {
  const { onStart, onEnd, onError } = callbacks;

  if (!text || !isSpeechSynthesisSupported()) {
    onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = VOICE_LANGS.includes(lang) ? lang : "hi-IN";
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    // Prefer a matching regional voice if installed on the device
    const voices = window.speechSynthesis.getVoices();
    const langPrefix = utterance.lang.split("-")[0];
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === utterance.lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => {
      onError?.();
      onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  } catch (_) {
    onEnd?.();
  }
}
