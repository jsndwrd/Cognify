"use client";

const Footer = () => (
  <footer className="px-5 py-8 text-center space-y-4 animate-fade-in">
    <p className="text-sm text-muted-foreground">
      © 2026 Cognify Health. All rights reserved.
    </p>
    {/* <div className="flex justify-center gap-5">
      {["twitter", "instagram", "linkedin"].map((s) => (
        <button key={s} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground">
          <span className="text-xs font-bold uppercase">{s[0]}</span>
        </button>
      ))}
    </div> */}
  </footer>
);

export default Footer;
