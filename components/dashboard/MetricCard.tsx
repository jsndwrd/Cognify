"use client";

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  change: string;
  changeColor: "success" | "destructive" | "warning";
  progressColor: string;
  progressPercent: number;
  subtext: string;
}

const MetricCard = ({
  icon,
  label,
  value,
  unit,
  change,
  changeColor,
  progressColor,
  progressPercent,
  subtext,
}: MetricCardProps) => {
  const changeColorClass =
    changeColor === "success"
      ? "text-success bg-success/10"
      : changeColor === "warning"
      ? "text-warning bg-warning/10"
      : "text-destructive bg-destructive/10";

  return (
    <div className="bg-card rounded-2xl p-5 border border-border/60 shadow-sm hover:shadow-md transition-shadow animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-2xl bg-muted/70 flex items-center justify-center">
          {icon}
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${changeColorClass}`}>
          {change}
        </span>
      </div>
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
      <p className="text-3xl font-extrabold text-foreground mt-1 tracking-tight">
        {value} <span className="text-sm font-medium text-muted-foreground">{unit}</span>
      </p>
      <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${progressPercent}%`, backgroundColor: progressColor }}
        />
      </div>
      <p className="text-[11px] text-muted-foreground mt-2">{subtext}</p>
    </div>
  );
};

export default MetricCard;
