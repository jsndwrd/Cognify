"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Smartphone, RefreshCw, Bell, Timer } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";

const screenTimeWeekly = [
  { day: "Mon", hours: 4.5 },
  { day: "Tue", hours: 5.2 },
  { day: "Wed", hours: 4.8 },
  { day: "Thu", hours: 6.0 },
  { day: "Fri", hours: 6.2 },
  { day: "Sat", hours: 5.8 },
  { day: "Sun", hours: 7.1 },
];

const metrics = [
  { icon: <RefreshCw className="w-4 h-4 text-destructive" />, label: "App Switches/hr", value: "32", baseline: "18/hr", status: "high" },
  { icon: <Bell className="w-4 h-4 text-warning" />, label: "Notif Response", value: "4.2s", baseline: "2.1s avg", status: "medium" },
  { icon: <Timer className="w-4 h-4 text-primary" />, label: "Avg Session", value: "1.8m", baseline: "3.5m avg", status: "high" },
  { icon: <Smartphone className="w-4 h-4 text-muted-foreground" />, label: "Fragmentation", value: "0.72", baseline: "0.40 baseline", status: "high" },
];

const categoryBreakdown = [
  { category: "Social Media", time: "2h 30m", percent: 40, color: "bg-destructive" },
  { category: "Productivity", time: "1h 15m", percent: 20, color: "bg-success" },
  { category: "Entertainment", time: "1h 00m", percent: 16, color: "bg-warning" },
  { category: "Communication", time: "0h 52m", percent: 14, color: "bg-primary" },
  { category: "Other", time: "0h 35m", percent: 10, color: "bg-muted-foreground" },
];

const statusColor = (s: string) => s === "high" ? "text-destructive bg-destructive/10" : s === "medium" ? "text-warning bg-warning/10" : "text-success bg-success/10";

export default function DigitalHabitsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <header className="sticky top-0 bg-background/80 backdrop-blur-md z-40 px-5 py-4 flex items-center gap-3">
        <button onClick={() => router.push("/")} className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-muted transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-lg font-extrabold text-foreground">Digital Habits</h1>
          <p className="text-xs text-muted-foreground">App usage & attention patterns</p>
        </div>
      </header>

      <main className="px-5 pb-8 space-y-6">
        <div className="bg-card rounded-2xl p-5 border border-border/60">
          <h3 className="font-bold text-foreground mb-1">Screen Time This Week</h3>
          <p className="text-xs text-muted-foreground mb-4">Hours per day</p>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={screenTimeWeekly}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225,15%,90%)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(225,10%,48%)" tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(225,10%,48%)" tickLine={false} domain={[0, 9]} />
              <ReferenceLine y={5} stroke="hsl(160,65%,38%)" strokeDasharray="5 5" strokeOpacity={0.5} />
              <Area type="monotone" dataKey="hours" stroke="hsl(36,100%,50%)" fill="hsl(36,100%,50%)" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {metrics.map((m) => (
            <div key={m.label} className="bg-card rounded-xl p-4 border border-border/60">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">{m.icon}</div>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${statusColor(m.status)}`}>
                  {m.status === "high" ? "⚠ High" : "Moderate"}
                </span>
              </div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{m.label}</p>
              <p className="text-xl font-extrabold text-foreground">{m.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{m.baseline}</p>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-2xl p-5 border border-border/60">
          <h3 className="font-bold text-foreground mb-4">Today's Breakdown</h3>
          <div className="space-y-3">
            {categoryBreakdown.map((cat) => (
              <div key={cat.category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-foreground font-medium">{cat.category}</span>
                  <span className="text-sm text-muted-foreground">{cat.time}</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${cat.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
