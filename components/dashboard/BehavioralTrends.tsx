"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts";

const data = [
  { day: 5, focus: 65 }, { day: 8, focus: 72 }, { day: 10, focus: 78 },
  { day: 12, focus: 75 }, { day: 14, focus: 80 }, { day: 16, focus: 82 },
  { day: 18, focus: 70 }, { day: 20, focus: 68 }, { day: 22, focus: 60 },
  { day: 24, focus: 55 }, { day: 26, focus: 58 }, { day: 28, focus: 62 },
  { day: 30, focus: 50 },
];

const BehavioralTrends = () => {
  return (
    <div className="mx-5 bg-card rounded-2xl p-5 border border-border animate-fade-in">
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="text-lg font-bold text-foreground">Behavioral Trends</h3>
          <p className="text-xs text-muted-foreground">30-Day Analysis with Baseline Overlay</p>
        </div>
        <select className="text-xs bg-muted rounded-lg px-3 py-1.5 border-none text-foreground font-medium">
          <option>Focus vs Screen Time</option>
        </select>
      </div>
      <div className="flex items-center gap-4 mt-3 mb-2">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-0.5 bg-primary rounded" />
          <span className="text-xs text-muted-foreground">Focus Score</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-0.5 border-t-2 border-dashed border-muted-foreground/40" />
          <span className="text-xs text-muted-foreground">Baseline</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" tickLine={false} />
          <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" tickLine={false} domain={[0, 100]} />
          <ReferenceLine y={70} stroke="hsl(220,9%,46%)" strokeDasharray="5 5" strokeOpacity={0.4} />
          <Line
            type="monotone"
            dataKey="focus"
            stroke="hsl(234, 58%, 55%)"
            strokeWidth={2.5}
            dot={false}
            fill="hsl(234, 58%, 55%)"
            fillOpacity={0.08}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BehavioralTrends;
