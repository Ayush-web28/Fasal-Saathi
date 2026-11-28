"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AlertBanner() {
  const [alerts, setAlerts] = useState([]);
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetch("/api/schemes")
      .then((res) => res.json())
      .then((data) => {
        if (mounted && Array.isArray(data.alerts)) {
          setAlerts(data.alerts);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  if (dismissed || !alerts.length) return null;

  const current = alerts[index % alerts.length];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        className="w-full rounded-2xl bg-amber-50/95 border border-amber-300 shadow-soft px-4 py-3 flex items-start sm:items-center justify-between gap-3"
        role="region"
        aria-label="Proactive Farm Alert"
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl shrink-0">{current.icon}</span>
          <div>
            <p className="font-bold text-sm text-amber-950 font-devanagari">
              {current.titleHindi}
            </p>
            <p className="text-xs sm:text-sm text-amber-900/90 font-devanagari mt-0.5">
              {current.messageHindi}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {alerts.length > 1 && (
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % alerts.length)}
              className="px-2.5 py-1 rounded-full bg-amber-200/70 hover:bg-amber-200 text-amber-950 text-xs font-bold"
              title="Next Alert"
            >
              अगला ({(index % alerts.length) + 1}/{alerts.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="w-7 h-7 rounded-full hover:bg-amber-200/60 text-amber-900 flex items-center justify-center text-sm font-bold"
            aria-label="Dismiss alert"
          >
            ✕
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
