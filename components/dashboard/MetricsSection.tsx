"use client";

import { Bed, Brain, Smartphone } from "lucide-react";
import MetricCard from "./MetricCard";

const MetricsSection = () => {
  return (
    <div className="px-5 space-y-4">
      <MetricCard
        icon={<Bed className="w-5 h-5 text-primary" />}
        label="Sleep Duration"
        value="5.8"
        unit="hrs"
        change="-1.2 hrs"
        changeColor="destructive"
        progressColor="hsl(234, 58%, 55%)"
        progressPercent={83}
        subtext="Baseline: 7.0 hrs"
      />
      <MetricCard
        icon={<Brain className="w-5 h-5 text-success" />}
        label="Focus Score"
        value="78"
        unit="/100"
        change="+12%"
        changeColor="success"
        progressColor="hsl(152, 60%, 42%)"
        progressPercent={78}
        subtext="Daily Goal: 75"
      />
      <MetricCard
        icon={<Smartphone className="w-5 h-5 text-warning" />}
        label="Screen Time"
        value="6h 12m"
        unit=""
        change="+45m"
        changeColor="warning"
        progressColor="hsl(32, 95%, 55%)"
        progressPercent={88}
        subtext="Social Media: 2h 30m"
      />
    </div>
  );
};

export default MetricsSection;
