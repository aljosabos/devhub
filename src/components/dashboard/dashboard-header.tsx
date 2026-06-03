'use client';

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MobileSidebar } from "./sidebar";
import { Search, Plus } from "lucide-react";

interface DashboardHeaderProps {
  isSidebarOpen: boolean;
  onSidebarOpenChange: (open: boolean) => void;
}

export function DashboardHeader({ isSidebarOpen, onSidebarOpenChange }: DashboardHeaderProps) {
  return (
    <header className="border-b border-border p-4 md:px-6 md:py-4 flex items-center gap-4">
      <MobileSidebar isOpen={isSidebarOpen} onOpenChange={onSidebarOpenChange} />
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
  );
}