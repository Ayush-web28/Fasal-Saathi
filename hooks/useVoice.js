"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import {
  startListening as startWebSpeech,
  stopListening as stopWebSpeech,
  speak as speakText,
  stopSpeaking as stopWebSpeaking,
  isSpeechRecognitionSupported,
} from "@/lib/voice";

/**
 * React hook managing voice states: idle -> listening -> processing -> speaking
 */
export function useVoice(language = "hi-IN") {
  const [voiceState, setVoiceState] = useState("idle"); // idle | listening | processing | speaking
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [error, setError] = useState(null);
  const [noiseWarning, setNoiseWarning] = useState(null);
  const [isSupported, setIsSupported] = useState(true);

  const finalTranscriptRef = useRef("");
  const onFinalCallbackRef = useRef(null);

  useEffect(() => {
    setIsSupported(isSpeechRecognitionSupported());
    return () => {
      stopWebSpeech();
      stopWebSpeaking();
    };
  }, []);

  const clearError = useCallback(() => {
    setError(null);
    setNoiseWarning(null);
  }, []);

  const startListening = useCallback(
    (onFinalTranscript) => {
      clearError();
      stopWebSpeaking();
      finalTranscriptRef.current = "";
      setTranscript("");
      setInterimTranscript("");
      onFinalCallbackRef.current = onFinalTranscript || null;

      startWebSpeech(language, {
        onStart: () => {
          setVoiceState("listening");
        },
        onResult: ({ interim, finalText, isFinal }) => {
          if (interim) {
            setInterimTranscript(interim);
          }
          if (isFinal && finalText) {
            finalTranscriptRef.current = finalText;
            setTranscript(finalText);
            setInterimTranscript("");
          }
        },
        onLowConfidence: (msg) => {
          setNoiseWarning(msg);
        },
        onError: (err) => {
          setError(err.message);
          setVoiceState("idle");
        },
        onEnd: () => {
          const captured = finalTranscriptRef.current.trim();
          if (captured && onFinalCallbackRef.current) {
            onFinalCallbackRef.current(captured);
          } else {
            setVoiceState((prev) => (prev === "listening" ? "idle" : prev));
          }
        },
      });
    },
    [language, clearError]
  );

  const stopListening = useCallback(() => {
    stopWebSpeech();
  }, []);

  const speak = useCallback(
    (text, langOverride) => {
      const targetLang = langOverride || language;
      speakText(text, targetLang, {
        onStart: () => setVoiceState("speaking"),
        onEnd: () => setVoiceState("idle"),
        onError: () => setVoiceState("idle"),
      });
    },
    [language]
  );

  const stopSpeaking = useCallback(() => {
    stopWebSpeaking();
    setVoiceState("idle");
  }, []);

  return {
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
  };
}
