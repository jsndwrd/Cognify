"use client";

import { useState } from "react";
import Header from "@/components/dashboard/Header";
import GreetingSection from "@/components/dashboard/GreetingSection";
import AnomalyAlert from "@/components/dashboard/AnomalyAlert";
import MetricsSection from "@/components/dashboard/MetricsSection";
import BehavioralTrends from "@/components/dashboard/BehavioralTrends";
import StatusBreakdown from "@/components/dashboard/StatusBreakdown";
import CopingTools from "@/components/dashboard/CopingTools";
import PatientRiskMonitor from "@/components/dashboard/PatientRiskMonitor";
import Footer from "@/components/dashboard/Footer";
import MobileSidebar from "@/components/dashboard/MobileSidebar";

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto relative">
      <MobileSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <main className="space-y-6 pb-8">
        <GreetingSection />
        <AnomalyAlert />
        <MetricsSection />
        <BehavioralTrends />
        <StatusBreakdown />
        <CopingTools />
        <PatientRiskMonitor />
      </main>
      <Footer />
    </div>
  );
}
