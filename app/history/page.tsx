"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarDays, TrendingUp, TrendingDown, Minus } from "lucide-react";

const historyData = [
  { date: "Mar 5, 2026", status: "Mild Drift", statusColor: "text-warning bg-warning/10", focus: 78, sleep: 5.8, screen: "6h 12m", trend: "down" },
  { date: "Mar 4, 2026", status: "Mild Drift", statusColor: "text-warning bg-warning/10", focus: 72, sleep: 6.1, screen: "5h 45m", trend: "down" },
  { date: "Mar 3, 2026", status: "Stable", statusColor: "text-success bg-success/10", focus: 81, sleep: 7.0, screen: "4h 30m", trend: "up" },
  { date: "Mar 2, 2026", status: "Stable", statusColor: "text-success bg-success/10", focus: 85, sleep: 7.2, screen: "4h 15m", trend: "up" },
  { date: "Mar 1, 2026", status: "Stable", statusColor: "text-success bg-success/10", focus: 83, sleep: 7.1, screen: "4h 50m", trend: "stable" },
  { date: "Feb 28, 2026", status: "Attention Needed", statusColor: "text-destructive bg-destructive/10", focus: 58, sleep: 4.9, screen: "7h 30m", trend: "down" },
  { date: "Feb 27, 2026", status: "Mild Drift", statusColor: "text-warning bg-warning/10", focus: 65, sleep: 5.5, screen: "6h 45m", trend: "down" },
  { date: "Feb 26, 2026", status: "Stable", statusColor: "text-success bg-success/10", focus: 80, sleep: 6.8, screen: "5h 00m", trend: "stable" },
  { date: "Feb 25, 2026", status: "Stable", statusColor: "text-success bg-success/10", focus: 82, sleep: 7.0, screen: "4h 30m", trend: "up" },
  { date: "Feb 24, 2026", status: "Stable", statusColor: "text-success bg-success/10", focus: 79, sleep: 7.3, screen: "4h 20m", trend: "stable" },
];

const TrendIcon = ({ trend }: { trend: string }) => {
  if (trend === "up") return <TrendingUp className="w-4 h-4 text-success" />;
  if (trend === "down") return <TrendingDown className="w-4 h-4 text-destructive" />;
  return <Minus className="w-4 h-4 text-muted-foreground" />;
};

export default function HistoryPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <header className="sticky top-0 bg-background/80 backdrop-blur-md z-40 px-5 py-4 flex items-center gap-3">
        <button onClick={() => router.push("/")} className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-muted transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-lg font-extrabold text-foreground">History</h1>
          <p className="text-xs text-muted-foreground">Daily behavioral log</p>
        </div>
      </header>

      <main className="px-5 pb-8">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card rounded-xl p-3 border border-border/60 text-center">
            <p className="text-2xl font-extrabold text-success">6</p>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">Stable Days</p>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border/60 text-center">
            <p className="text-2xl font-extrabold text-warning">3</p>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">Drift Days</p>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border/60 text-center">
            <p className="text-2xl font-extrabold text-destructive">1</p>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">Alert Days</p>
          </div>
        </div>

        <div className="space-y-2">
          {historyData.map((day) => (
            <div key={day.date} className="bg-card rounded-xl p-4 border border-border/60 hover:shadow-sm transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-semibold text-foreground">{day.date}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${day.statusColor}`}>
                  {day.status}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-2">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Focus</p>
                  <p className="text-sm font-bold text-foreground">{day.focus}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Sleep</p>
                  <p className="text-sm font-bold text-foreground">{day.sleep}h</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Screen</p>
                  <p className="text-sm font-bold text-foreground">{day.screen}</p>
                </div>
                <div className="flex items-end justify-end">
                  <TrendIcon trend={day.trend} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
