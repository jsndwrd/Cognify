"use client";

import { ArrowRight, Clock } from "lucide-react";

const AnomalyAlert = () => {
  return (
    <div className="mx-5 rounded-3xl p-6 text-primary-foreground animate-fade-in relative overflow-hidden" style={{
      background: "linear-gradient(145deg, hsl(245 60% 58%) 0%, hsl(230 75% 60%) 40%, hsl(215 85% 62%) 100%)"
    }}>
      {/* Decorative glass circle */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5" />
      <div className="absolute bottom-4 -left-8 w-24 h-24 rounded-full bg-white/5" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-primary-foreground/15 backdrop-blur-sm flex items-center justify-center mb-4">
          <span className="text-2xl">🧘</span>
        </div>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[10px] font-bold uppercase tracking-widest bg-primary-foreground/20 backdrop-blur-sm px-2.5 py-1 rounded-lg">
            Anomaly Detected
          </span>
          <span className="flex items-center gap-1 text-xs text-primary-foreground/60">
            <Clock className="w-3 h-3" /> Just now
          </span>
        </div>
        <h2 className="text-xl font-bold mb-2 leading-tight">High App-Switching Rate Detected</h2>
        <p className="text-sm text-primary-foreground/75 leading-relaxed mb-5">
          Your switching frequency is 2.4σ above baseline. This often indicates fragmentation. Try the{" "}
          <span className="font-bold text-primary-foreground">2-Minute Focus Reset</span>.
        </p>
        <button className="w-full bg-primary-foreground text-primary font-bold rounded-2xl py-3.5 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg">
          Start Reset <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AnomalyAlert;
