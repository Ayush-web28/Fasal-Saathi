"use client";

import { initializeApp, getApps } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  doc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const LOCAL_STORAGE_KEY = "fasal_saathi_history_v1";
const SESSION_KEY = "fasal_saathi_session_id";

export function isFirebaseConfigured() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

function getClientSessionId() {
  if (typeof window === "undefined") return "server";
  let sid = localStorage.getItem(SESSION_KEY);
  if (!sid) {
    sid = "farmer_" + Math.random().toString(36).slice(2, 10);
    localStorage.setItem(SESSION_KEY, sid);
  }
  return sid;
}

function getFirebaseClients() {
  if (!isFirebaseConfigured() || typeof window === "undefined") return null;
  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const auth = getAuth(app);
  return { db, auth };
}

export async function ensureAnonymousSession() {
  const clients = getFirebaseClients();
  if (!clients) return getClientSessionId();
  try {
    if (!clients.auth.currentUser) {
      await signInAnonymously(clients.auth);
    }
    return clients.auth.currentUser?.uid || getClientSessionId();
  } catch (_) {
    return getClientSessionId();
  }
}

function readLocalHistory() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

function writeLocalHistory(items) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items.slice(0, 50)));
  } catch (_) {}
}

/**
 * Saves a farmer query & advisory response to Firestore (or localStorage fallback).
 */
export async function saveQueryToHistory(entry) {
  const item = {
    id: String(entry.id || Date.now()),
    query: entry.query || "",
    response: entry.response || "",
    category: entry.category || "crop_advisory",
    language: entry.language || "hi-IN",
    bookmarked: Boolean(entry.bookmarked),
    timestamp:
      entry.timestamp ||
      new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    createdAtMs: Date.now(),
  };

  // Always save locally for instant offline / 2G access
  const existing = readLocalHistory();
  writeLocalHistory([item, ...existing]);

  const clients = getFirebaseClients();
  if (clients) {
    try {
      const uid = await ensureAnonymousSession();
      await addDoc(collection(clients.db, "queries"), {
        ...item,
        sessionId: uid,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.warn("Firestore save skipped:", err?.message);
    }
  }

  return item;
}

/**
 * Loads recent farmer queries from Firestore (or localStorage fallback).
 */
export async function loadQueryHistory() {
  const local = readLocalHistory();
  const clients = getFirebaseClients();

  if (!clients) return local;

  try {
    await ensureAnonymousSession();
    const q = query(
      collection(clients.db, "queries"),
      orderBy("createdAtMs", "desc"),
      limit(30)
    );
    const snap = await getDocs(q);
    if (snap.empty) return local;
    return snap.docs.map((d) => ({ docId: d.id, ...d.data() }));
  } catch (_) {
    return local;
  }
}

/**
 * Toggles bookmark status for a saved advisory item.
 */
export async function toggleQueryBookmark(itemId, nextState) {
  const local = readLocalHistory();
  const updated = local.map((item) =>
    String(item.id) === String(itemId) ? { ...item, bookmarked: nextState } : item
  );
  writeLocalHistory(updated);

  const clients = getFirebaseClients();
  if (clients) {
    try {
      const target = updated.find((i) => String(i.id) === String(itemId));
      if (target?.docId) {
        await updateDoc(doc(clients.db, "queries", target.docId), {
          bookmarked: nextState,
        });
      }
    } catch (_) {}
  }

  return updated;
}
