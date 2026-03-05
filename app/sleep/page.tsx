"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Moon, Sunrise, Clock, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";

const weeklyData = [
  { day: "Mon", hours: 7.2 },
  { day: "Tue", hours: 6.8 },
  { day: "Wed", hours: 7.0 },
  { day: "Thu", hours: 5.5 },
  { day: "Fri", hours: 5.8 },
  { day: "Sat", hours: 6.1 },
  { day: "Sun", hours: 5.3 },
];

const insights = [
  { icon: <Clock className="w-4 h-4 text-primary" />, label: "Avg. Bedtime", value: "12:45 AM", note: "1.5h later than baseline", noteColor: "text-warning" },
  { icon: <Sunrise className="w-4 h-4 text-warning" />, label: "Avg. Wake Time", value: "7:30 AM", note: "Consistent", noteColor: "text-success" },
  { icon: <Moon className="w-4 h-4 text-primary" />, label: "Avg. Duration", value: "6.2 hrs", note: "Below 7hr baseline", noteColor: "text-destructive" },
  { icon: <TrendingDown className="w-4 h-4 text-destructive" />, label: "Sleep Quality Trend", value: "Declining", note: "Last 5 days", noteColor: "text-destructive" },
];

const recentNights = [
  { date: "Tonight", bedtime: "1:15 AM", wakeTime: "7:05 AM", duration: "5.8h", quality: "Poor" },
  { date: "Last night", bedtime: "12:30 AM", wakeTime: "6:45 AM", duration: "6.3h", quality: "Fair" },
  { date: "2 days ago", bedtime: "11:45 PM", wakeTime: "7:00 AM", duration: "7.2h", quality: "Good" },
  { date: "3 days ago", bedtime: "12:00 AM", wakeTime: "6:30 AM", duration: "6.5h", quality: "Fair" },
  { date: "4 days ago", bedtime: "11:30 PM", wakeTime: "6:50 AM", duration: "7.3h", quality: "Good" },
];

const qualityColor = (q: string) => {
  if (q === "Good") return "text-success bg-success/10";
  if (q === "Fair") return "text-warning bg-warning/10";
  return "text-destructive bg-destructive/10";
};

export default function SleepTrackingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <header className="sticky top-0 bg-background/80 backdrop-blur-md z-40 px-5 py-4 flex items-center gap-3">
        <button onClick={() => router.push("/")} className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-muted transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-lg font-extrabold text-foreground">Sleep Tracking</h1>
          <p className="text-xs text-muted-foreground">Passive sleep pattern analysis</p>
        </div>
      </header>

      <main className="px-5 pb-8 space-y-6">
        <div className="bg-card rounded-2xl p-5 border border-border/60">
          <h3 className="font-bold text-foreground mb-1">This Week</h3>
          <p className="text-xs text-muted-foreground mb-4">Sleep duration (hours)</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225,15%,90%)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(225,10%,48%)" tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(225,10%,48%)" tickLine={false} domain={[0, 9]} />
              <ReferenceLine y={7} stroke="hsl(160,65%,38%)" strokeDasharray="5 5" strokeOpacity={0.5} label={{ value: "Baseline", fontSize: 9, fill: "hsl(160,65%,38%)" }} />
              <Bar dataKey="hours" fill="hsl(245, 60%, 58%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {insights.map((item) => (
            <div key={item.label} className="bg-card rounded-xl p-4 border border-border/60">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center mb-2">{item.icon}</div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{item.label}</p>
              <p className="text-lg font-extrabold text-foreground">{item.value}</p>
              <p className={`text-[11px] font-medium mt-0.5 ${item.noteColor}`}>{item.note}</p>
            </div>
          ))}
        </div>

        <section>
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Recent Nights</h3>
          <div className="space-y-2">
            {recentNights.map((night) => (
              <div key={night.date} className="bg-card rounded-xl p-4 border border-border/60 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">{night.date}</p>
                  <p className="text-[11px] text-muted-foreground">{night.bedtime} → {night.wakeTime} · {night.duration}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${qualityColor(night.quality)}`}>
                  {night.quality}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
