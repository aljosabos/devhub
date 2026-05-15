import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border p-4">
        <h2 className="text-lg font-semibold mb-4">Sidebar</h2>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="border-b border-border p-4">
          <div className="flex items-center gap-4">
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
          </div>
        </header>

        {/* Main Area */}
        <div className="flex-1 p-4">
          <h2 className="text-lg font-semibold">Main</h2>
        </div>
      </main>
    </div>
  );
}