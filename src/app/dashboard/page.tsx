'use client';

import { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DesktopSidebar, MobileSidebar } from "@/components/dashboard/sidebar";
import { Search, Plus } from "lucide-react";

export default function DashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-full">
      {/* Desktop Sidebar */}
      <DesktopSidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="border-b border-border p-4 md:px-6 md:py-4 flex items-center gap-4">
          <MobileSidebar isOpen={isSidebarOpen} onOpenChange={setIsSidebarOpen} />
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search items..."
              className="pl-10"
            />
          </div>
          <Button variant="default">
            <Plus className="h-4 w-4 mr-2" />
            New Item
          </Button>
        </header>

        {/* Main Area */}
        <div className="flex-1 p-4 md:p-6">
          <h2 className="text-lg font-semibold mb-4">Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 border border-border rounded-lg">
              <h3 className="font-medium mb-2">Welcome to Devhub</h3>
              <p className="text-sm text-muted-foreground">
                Your developer knowledge hub for snippets, prompts, commands, and more.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}