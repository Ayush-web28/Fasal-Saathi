"use client";

export default function WisprFlowBadge({ activeMode = "wispr_flow", onSwitchMode }) {
  return (
    <div className="w-full rounded-2xl bg-gradient-to-r from-forest/10 via-wheat/80 to-soil/10 border border-forest/20 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="w-9 h-9 rounded-xl bg-forest text-cream flex items-center justify-center text-lg shadow-sm">
          🎙️
        </span>
        <div className="text-left">
          <p className="text-sm font-bold text-forest flex items-center gap-1.5">
            <span>Powered by Wispr Flow</span>
            <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-leaf text-cream">
              Primary Voice Engine
            </span>
          </p>
          <p className="text-xs text-earth/80">
            Fallback chain: Wispr Flow → Web Speech API → Manual Input
          </p>
        </div>
      </div>

      {onSwitchMode && (
        <div className="flex items-center gap-1.5 bg-cream/90 p-1 rounded-full border border-soil/15">
          <button
            type="button"
            onClick={() => onSwitchMode("wispr_flow")}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeMode === "wispr_flow"
                ? "bg-forest text-cream shadow-sm"
                : "text-earth hover:bg-wheat"
            }`}
          >
            Wispr Flow
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode("web_speech")}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeMode === "web_speech"
                ? "bg-forest text-cream shadow-sm"
                : "text-earth hover:bg-wheat"
            }`}
          >
            Browser Mic
          </button>
        </div>
      )}
    </div>
  );
}
