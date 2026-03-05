"use client";

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";

const data = [
  { subject: "Focus", value: 78 },
  { subject: "Sleep", value: 55 },
  { subject: "Mood", value: 40 },
  { subject: "Screen Time", value: 65 },
];

const statusItems = [
  { label: "Focus", status: "Stable", color: "text-primary", dot: "bg-primary" },
  { label: "Sleep", status: "Mild Drift", color: "text-warning", dot: "bg-warning" },
  { label: "Habits", status: "Deviation Detected", color: "text-destructive", dot: "bg-destructive" },
];

const StatusBreakdown = () => {
  return (
    <div className="mx-5 bg-card rounded-2xl p-5 border border-border animate-fade-in">
      <h3 className="text-lg font-bold text-foreground">Status Breakdown</h3>
      <p className="text-xs text-muted-foreground mb-2">Current deviation from baseline</p>
      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={data} cx="50%" cy="50%">
          <PolarGrid stroke="hsl(220,13%,91%)" />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "hsl(220,9%,46%)" }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 9 }} />
          <Radar
            dataKey="value"
            stroke="hsl(234, 58%, 55%)"
            fill="hsl(234, 58%, 55%)"
            fillOpacity={0.15}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
      <div className="flex justify-center mb-4">
        <span className="text-xs font-medium bg-destructive/10 text-destructive px-3 py-1 rounded-full">
          ! Attention Needed
        </span>
      </div>
      <div className="space-y-3">
        {statusItems.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${item.dot}`} />
              <span className="text-sm text-foreground">{item.label}</span>
            </div>
            <span className={`text-sm font-semibold ${item.color}`}>{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusBreakdown;
