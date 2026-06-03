'use client';

import { useState } from 'react';
import { DesktopSidebar } from "./sidebar";
import { DashboardHeader } from "./dashboard-header";
import { DashboardContent } from "./dashboard-content";

export function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-full">
      <DesktopSidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <DashboardHeader isSidebarOpen={isSidebarOpen} onSidebarOpenChange={setIsSidebarOpen} />
        <DashboardContent />
      </main>
    </div>
  );
}