"use client";

const GreetingSection = () => {
  return (
    <div className="px-5 pb-4 animate-fade-in">
      <h1 className="text-2xl font-bold text-foreground">
        Good Morning, Jason 👋
      </h1>
      <p className="text-muted-foreground mt-1">
        Here's your behavioral summary for today.
      </p>
      <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border">
        <span className="w-2.5 h-2.5 rounded-full bg-warning" />
        <span className="text-sm text-foreground">
          Status: <span className="text-warning font-medium">Mild Drift</span>
        </span>
      </div>
    </div>
  );
};

export default GreetingSection;
