"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Zap, CheckCircle2, Clock, ChevronRight, Sparkles } from "lucide-react";

const activeInterventions = [
  {
    id: 1,
    type: "Focus Reset",
    title: "2-Minute Focus Reset",
    description: "Your app-switching rate is 2.4σ above baseline. This quick reset can help restore single-task focus.",
    steps: [
      "Close all open apps on your phone",
      "Take 3 slow, deep breaths (4 seconds in, 7 hold, 8 out)",
      "Choose ONE task you want to focus on",
      "Set a 25-minute timer and begin",
    ],
    severity: "high",
    triggeredAt: "Just now",
    completed: false,
  },
  {
    id: 2,
    type: "Sleep Hygiene",
    title: "Evening Wind-Down Routine",
    description: "Your sleep onset has shifted 1.5hrs later than baseline this week. Try this pre-sleep protocol.",
    steps: [
      "Set a 'screens off' alarm for 10pm",
      "Switch phone to grayscale mode",
      "Read or listen to calm music for 15 min",
      "Use the 4-7-8 breathing technique in bed",
    ],
    severity: "medium",
    triggeredAt: "2 hours ago",
    completed: false,
  },
];

const pastInterventions = [
  { id: 3, title: "Task Breakdown Session", type: "Productivity", completedAt: "Yesterday", helpful: true },
  { id: 4, title: "Sensory Reset", type: "Mindfulness", completedAt: "2 days ago", helpful: true },
  { id: 5, title: "Movement Break", type: "Physical", completedAt: "3 days ago", helpful: false },
  { id: 6, title: "Pomodoro Sprint", type: "Focus", completedAt: "4 days ago", helpful: true },
];

export default function InterventionsPage() {
  const router = useRouter();
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [completedIds, setCompletedIds] = useState<number[]>([]);

  const markComplete = (id: number) => {
    setCompletedIds((prev) => [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <header className="sticky top-0 bg-background/80 backdrop-blur-md z-40 px-5 py-4 flex items-center gap-3">
        <button onClick={() => router.push("/")} className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-muted transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-lg font-extrabold text-foreground">Interventions</h1>
          <p className="text-xs text-muted-foreground">AI-triggered coping strategies</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 bg-destructive/10 text-destructive px-2.5 py-1 rounded-lg">
          <Sparkles className="w-3 h-3" />
          <span className="text-xs font-bold">{activeInterventions.length} Active</span>
        </div>
      </header>

      <main className="px-5 pb-8 space-y-6">
        <section>
          <h2 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Active Now</h2>
          <div className="space-y-3">
            {activeInterventions.map((item) => {
              const isExpanded = expandedId === item.id;
              const isCompleted = completedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`bg-card rounded-2xl border transition-all ${
                    isCompleted ? "border-success/30 opacity-60" : item.severity === "high" ? "border-primary/30 shadow-md" : "border-border"
                  }`}
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="w-full p-5 text-left"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className={`w-4 h-4 ${item.severity === "high" ? "text-primary" : "text-warning"}`} />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{item.type}</span>
                        <span className="text-[10px] text-muted-foreground">· {item.triggeredAt}</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                    </div>
                    <h3 className="font-bold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{item.description}</p>
                  </button>

                  {isExpanded && !isCompleted && (
                    <div className="px-5 pb-5 space-y-4 animate-fade-in">
                      <div className="space-y-2">
                        {item.steps.map((step, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {i + 1}
                            </span>
                            <p className="text-sm text-foreground">{step}</p>
                          </div>
                        ))}
                      </div>
                      <button
                        onClick={() => markComplete(item.id)}
                        className="w-full bg-primary text-primary-foreground font-bold rounded-2xl py-3 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                      >
                        <CheckCircle2 className="w-4 h-4" /> Mark as Completed
                      </button>
                    </div>
                  )}
                  {isCompleted && (
                    <div className="px-5 pb-4 flex items-center gap-2 text-success">
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="text-sm font-semibold">Completed!</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Past Interventions</h2>
          <div className="space-y-2">
            {pastInterventions.map((item) => (
              <div key={item.id} className="bg-card rounded-xl p-4 border border-border/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-muted-foreground">{item.type}</span>
                      <span className="text-[11px] text-muted-foreground">· {item.completedAt}</span>
                    </div>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${item.helpful ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                  {item.helpful ? "Helpful" : "Neutral"}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
