"use client";

/**
 * Wispr Flow Integration Module
 *
 * Fallback chain:
 *   1. Wispr Flow (Desktop OS-level dictation into focused input OR API endpoint if configured)
 *   2. Web Speech API (Browser-native speech recognition)
 *   3. Manual text input (Always available)
 */

export const INPUT_MODES = {
  WISPR_FLOW: "wispr_flow",
  WEB_SPEECH: "web_speech",
  MANUAL: "manual",
};

export function isWisprApiConfigured() {
  return Boolean(
    typeof process !== "undefined" && process.env.NEXT_PUBLIC_WISPR_FLOW_ENABLED === "true"
  );
}

/**
 * Determines the best available transcription engine in the fallback chain.
 */
export function getPreferredEngine({ preferWispr = true, webSpeechSupported = false } = {}) {
  if (preferWispr) {
    return INPUT_MODES.WISPR_FLOW;
  }
  if (webSpeechSupported) {
    return INPUT_MODES.WEB_SPEECH;
  }
  return INPUT_MODES.MANUAL;
}

/**
 * Normalizes Wispr Flow dictated text (trims whitespace, preserves multilingual scripts
 * including Devanagari, Telugu, Tamil, Odia, Marathi, and Hinglish mid-sentence switches).
 */
export function normalizeWisprTranscript(rawText = "") {
  return rawText.replace(/\s+/g, " ").trim();
}

/**
 * Detects if a dictated string contains mixed scripts (e.g. Hindi + English / Hinglish),
 * which Wispr Flow handles natively.
 */
export function detectCodeSwitching(text = "") {
  const hasDevanagari = /[\u0900-\u097F]/.test(text);
  const hasLatin = /[a-zA-Z]/.test(text);
  return hasDevanagari && hasLatin;
}
