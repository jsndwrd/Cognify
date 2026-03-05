"use client";

import { Menu } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between px-5 py-4 sticky top-0 bg-background/80 backdrop-blur-md z-40">
      <span className="text-lg font-extrabold tracking-tight text-foreground">Cognify</span>
      <button
        onClick={onMenuClick}
        className="w-10 h-10 rounded-2xl flex items-center justify-center hover:bg-muted transition-colors"
      >
        <Menu className="w-5 h-5 text-foreground" />
      </button>
    </header>
  );
};

export default Header;
