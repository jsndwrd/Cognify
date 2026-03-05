"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, User, Bell, Shield, Palette, HelpCircle, LogOut, ChevronRight, ToggleRight } from "lucide-react";

const settingsGroups = [
  {
    title: "PROFILE",
    items: [
      { icon: <User className="w-4 h-4" />, label: "Personal Information", desc: "Name, email, patient ID", action: "navigate" },
      { icon: <Shield className="w-4 h-4" />, label: "Privacy & Data", desc: "What we collect, data export", action: "navigate" },
    ],
  },
  {
    title: "PREFERENCES",
    items: [
      { icon: <Bell className="w-4 h-4" />, label: "Notifications", desc: "Intervention alerts, reminders", action: "toggle", enabled: true },
      { icon: <Palette className="w-4 h-4" />, label: "Appearance", desc: "Theme, text size", action: "navigate" },
    ],
  },
  {
    title: "SUPPORT",
    items: [
      { icon: <HelpCircle className="w-4 h-4" />, label: "Help & FAQ", desc: "How Cognify works", action: "navigate" },
    ],
  },
];

export default function SettingsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <header className="sticky top-0 bg-background/80 backdrop-blur-md z-40 px-5 py-4 flex items-center gap-3">
        <button onClick={() => router.push("/")} className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-muted transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-lg font-extrabold text-foreground">Settings</h1>
      </header>

      <main className="px-5 pb-8 space-y-6">
        <div className="bg-card rounded-2xl p-5 border border-border/60 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center text-lg font-bold text-primary">
            JD
          </div>
          <div>
            <p className="font-bold text-foreground">Jason Davis</p>
            <p className="text-sm text-muted-foreground">jason.davis@email.com</p>
            <p className="text-xs text-muted-foreground">Patient ID: #88291</p>
          </div>
        </div>

        {settingsGroups.map((group) => (
          <section key={group.title}>
            <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2 px-1">{group.title}</h3>
            <div className="bg-card rounded-2xl border border-border/60 overflow-hidden divide-y divide-border/60">
              {group.items.map((item) => (
                <button key={item.label} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/50 transition-colors text-left">
                  <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-muted-foreground">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="text-[11px] text-muted-foreground">{item.desc}</p>
                  </div>
                  {item.action === "toggle" ? (
                    <ToggleRight className="w-6 h-6 text-primary" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              ))}
            </div>
          </section>
        ))}

        <button className="w-full flex items-center justify-center gap-2 bg-destructive/10 text-destructive font-bold rounded-2xl py-3.5 hover:bg-destructive/15 transition-colors">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>

        <p className="text-center text-[11px] text-muted-foreground">Cognify v1.0.0 · Built for ADHD care</p>
      </main>
    </div>
  );
}
