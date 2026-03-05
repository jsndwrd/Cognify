"use client";

import { Wind, ListChecks, EyeOff, PersonStanding } from "lucide-react";

const tools = [
  { icon: <Wind className="w-5 h-5 text-primary" />, bgIcon: "text-primary/10", title: "4-7-8 Breathing", desc: "Reduce anxiety in 2 minutes" },
  { icon: <ListChecks className="w-5 h-5 text-primary" />, bgIcon: "text-primary/10", title: "Task Breakdown", desc: "Split big tasks into small steps" },
  { icon: <EyeOff className="w-5 h-5 text-destructive" />, bgIcon: "text-destructive/10", title: "Sensory Reset", desc: "Close eyes, reduce input" },
  { icon: <PersonStanding className="w-5 h-5 text-warning" />, bgIcon: "text-warning/10", title: "Movement Break", desc: "Get dopamine flowing" },
];

const CopingTools = () => {
  return (
    <div className="px-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground">Quick Coping Tools</h3>
        <button className="text-sm text-primary font-semibold hover:underline">View Library</button>
      </div>
      <div className="space-y-3">
        {tools.map((tool) => (
          <div
            key={tool.title}
            className="bg-card rounded-2xl p-5 border border-border hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center mb-3">
              {tool.icon}
            </div>
            <h4 className="font-bold text-foreground">{tool.title}</h4>
            <p className="text-sm text-muted-foreground">{tool.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CopingTools;
