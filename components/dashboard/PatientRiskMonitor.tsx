"use client";

const patients = [
  { name: "Michael Chen", id: "#9921", status: "Stable", statusColor: "text-success bg-success/10", trend: "up" },
  { name: "Sarah Jones", id: "#8829", status: "Risk Alert", statusColor: "text-destructive bg-destructive/10", trend: "down" },
];

const PatientRiskMonitor = () => {
  return (
    <div className="px-5 animate-fade-in">
      <div className="border-t border-border pt-6 mb-4">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-bold uppercase tracking-wider bg-foreground text-background px-3 py-1.5 rounded">
            Psychologist View Preview
          </span>
          <h3 className="text-lg font-bold text-foreground">Patient Risk Monitor</h3>
        </div>
        <button className="text-sm text-primary font-semibold hover:underline">View All Patients</button>
      </div>
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="grid grid-cols-3 px-5 py-3 border-b border-border">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Patient</span>
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</span>
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Last Trend</span>
        </div>
        {patients.map((p) => (
          <div key={p.id} className="grid grid-cols-3 items-center px-5 py-4 border-b border-border last:border-b-0">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                  {p.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground">ID: {p.id}</p>
                </div>
              </div>
            </div>
            <div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.statusColor}`}>
                <span className="mr-1">●</span>{p.status}
              </span>
            </div>
            <div className="flex justify-end gap-0.5">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-full ${p.trend === "up" ? "bg-success" : "bg-warning"}`}
                  style={{ height: `${12 + Math.random() * 12}px` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientRiskMonitor;
