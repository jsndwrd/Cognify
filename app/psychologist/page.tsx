"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, MessageSquare, Clock, Star, Phone } from "lucide-react";

const psychologist = {
  name: "Dr. Sarah Mitchell",
  initials: "SM",
  specialization: "ADHD & Executive Function",
  rating: 4.9,
  experience: "12 years",
  nextSession: "Mar 8, 2026 · 10:00 AM",
  sessionType: "Video Call",
};

const upcomingSessions = [
  { date: "Mar 8", time: "10:00 AM", type: "Follow-Up Review", duration: "30 min" },
  { date: "Mar 22", time: "10:00 AM", type: "Monthly Assessment", duration: "45 min" },
];

const pastNotes = [
  { date: "Feb 22, 2026", title: "Bi-weekly Check-in", summary: "Focus scores stable. Discussed new time-blocking strategy. Sleep pattern slightly irregular — monitor this week." },
  { date: "Feb 8, 2026", title: "Follow-Up Review", summary: "Good improvement in app-switching rates. Morning routine intervention working well. Continue current approach." },
  { date: "Jan 25, 2026", title: "Initial Assessment", summary: "Baseline established. Key areas: sleep hygiene, screen time management. Started with 4-7-8 breathing intervention." },
];

export default function MyPsychologistPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <header className="sticky top-0 bg-background/80 backdrop-blur-md z-40 px-5 py-4 flex items-center gap-3">
        <button onClick={() => router.push("/")} className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-muted transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-lg font-extrabold text-foreground">My Psychologist</h1>
      </header>

      <main className="px-5 pb-8 space-y-6">
        <div className="bg-card rounded-2xl p-5 border border-border/60">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center text-lg font-bold text-primary shrink-0">
              {psychologist.initials}
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-foreground text-lg">{psychologist.name}</h2>
              <p className="text-sm text-muted-foreground">{psychologist.specialization}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="flex items-center gap-1 text-xs text-warning font-semibold">
                  <Star className="w-3 h-3 fill-current" /> {psychologist.rating}
                </span>
                <span className="text-xs text-muted-foreground">{psychologist.experience}</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button className="flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl py-2.5 text-sm font-bold hover:opacity-90 transition-opacity">
              <Phone className="w-4 h-4" /> Call
            </button>
            <button className="flex items-center justify-center gap-2 bg-muted text-foreground rounded-xl py-2.5 text-sm font-bold hover:bg-muted/70 transition-colors">
              <MessageSquare className="w-4 h-4" /> Message
            </button>
          </div>
        </div>

        <div className="rounded-2xl p-5 text-primary-foreground relative overflow-hidden" style={{
          background: "linear-gradient(145deg, hsl(245 60% 58%) 0%, hsl(230 75% 60%) 100%)"
        }}>
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
          <p className="text-[10px] font-bold uppercase tracking-widest text-primary-foreground/60 mb-1">Next Session</p>
          <p className="text-lg font-bold">{psychologist.nextSession}</p>
          <p className="text-sm text-primary-foreground/70 mt-1">{psychologist.sessionType} · 30 min</p>
        </div>

        <section>
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Upcoming Sessions</h3>
          <div className="space-y-2">
            {upcomingSessions.map((s) => (
              <div key={s.date} className="bg-card rounded-xl p-4 border border-border/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{s.type}</p>
                  <p className="text-[11px] text-muted-foreground">{s.date} · {s.time} · {s.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Session Notes</h3>
          <div className="space-y-3">
            {pastNotes.map((note) => (
              <div key={note.date} className="bg-card rounded-xl p-4 border border-border/60">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-foreground">{note.title}</span>
                  <span className="text-[10px] text-muted-foreground">{note.date}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{note.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
