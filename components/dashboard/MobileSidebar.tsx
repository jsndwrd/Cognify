"use client";

import { X, LayoutDashboard, Zap, CalendarDays, Moon, Smartphone, Users, Settings, LogOut } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { section: "DASHBOARD", items: [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Overview", path: "/" },
    { icon: <Zap className="w-5 h-5" />, label: "Interventions", path: "/interventions", badge: "New" },
    { icon: <CalendarDays className="w-5 h-5" />, label: "History", path: "/history" },
  ]},
  { section: "WELLNESS", items: [
    { icon: <Moon className="w-5 h-5" />, label: "Sleep Tracking", path: "/sleep" },
    { icon: <Smartphone className="w-5 h-5" />, label: "Digital Habits", path: "/digital-habits" },
  ]},
  { section: "ACCOUNT", items: [
    { icon: <Users className="w-5 h-5" />, label: "My Psychologist", path: "/psychologist" },
    { icon: <Settings className="w-5 h-5" />, label: "Settings", path: "/settings" },
  ]},
];

const MobileSidebar = ({ open, onClose }: MobileSidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();

  if (!open) return null;

  const handleNav = (path: string) => {
    router.push(path);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 w-80 bg-card z-50 animate-slide-in shadow-2xl flex flex-col rounded-r-3xl">
        <div className="px-5 py-5 flex items-center justify-between">
          <div>
            <span className="text-lg font-extrabold tracking-tight text-foreground">Cognify</span>
            <p className="text-xs text-primary font-semibold mt-0.5">Patient View</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-muted transition-colors">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
          {navItems.map((group) => (
            <div key={group.section}>
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest px-3 mb-2">{group.section}</p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleNav(item.path)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-[3px] border-primary shadow-sm"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto text-[10px] font-bold bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-border">
          <div className="flex items-center gap-3 bg-muted/60 rounded-2xl p-3">
            <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-sm font-bold text-primary">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">Jason Davis</p>
              <p className="text-xs text-muted-foreground">Patient ID: #88291</p>
            </div>
            <LogOut className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileSidebar;
