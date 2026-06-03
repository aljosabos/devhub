'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Menu, Star, LayoutDashboard, Folder, Clock, ChevronDown, ChevronRight } from 'lucide-react';
import { currentUser, itemTypes, collections } from '@/lib/mock-data';

interface SidebarContentProps {
  isCollapsed?: boolean;
  onCollapse?: () => void;
}

const favoriteCollections = collections.filter((c) => c.isFavorite);
const recentCollections = collections.slice(0, 2);

function SidebarContent({ isCollapsed = false, onCollapse }: SidebarContentProps) {
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(true);
  const [isRecentOpen, setIsRecentOpen] = useState(true);

  return (
    <div className="flex h-full flex-col p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onCollapse}
          className="flex items-center gap-2 font-semibold text-lg hover:opacity-80 transition-opacity"
        >
          <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shrink-0">
            <span className="text-primary-foreground font-bold">D</span>
          </div>
          {!isCollapsed && <span>Devhub</span>}
        </button>
        {!isCollapsed && onCollapse && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={onCollapse}
          >
            <Menu className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto">
        {/* Navigation Section */}
        <div className="space-y-1">
          {!isCollapsed && (
            <p className="text-xs font-medium text-muted-foreground mb-2 px-2">
              Navigation
            </p>
          )}
          <Link href="/dashboard">
            <Button
              variant="ghost"
              className={`w-full justify-start gap-2 ${isCollapsed ? 'justify-center px-2' : ''}`}
            >
              <LayoutDashboard className="h-4 w-4 shrink-0" />
              {!isCollapsed && <span>Dashboard</span>}
            </Button>
          </Link>
        </div>

        {/* Types Section */}
        <div className="space-y-1">
          {!isCollapsed && (
            <p className="text-xs font-bold text-muted-foreground mb-2 px-2 uppercase tracking-wider">
              Types
            </p>
          )}
          {itemTypes.map((type) => {
            const Icon = () => <span className="text-sm">{type.icon}</span>;
            return (
              <Link key={type.id} href={`/items/${type.name.toLowerCase()}`}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start gap-2 ${isCollapsed ? 'justify-center px-2' : ''}`}
                >
                  <Icon />
                  {!isCollapsed && <span>{type.name}s</span>}
                </Button>
              </Link>
            );
          })}
        </div>

        {/* Collections Section */}
        <div className="space-y-1">
          {!isCollapsed && (
            <button
              onClick={() => setIsCollectionsOpen(!isCollectionsOpen)}
              className="w-full flex items-center justify-between px-2 mb-2 text-xs font-bold text-muted-foreground uppercase tracking-wider hover:text-foreground transition-colors"
            >
              Collections
              {isCollectionsOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
            </button>
          )}
          {(!isCollapsed || !isCollectionsOpen) && (
            <div className={isCollectionsOpen ? 'space-y-1' : 'hidden'}>
              {collections.map((collection) => (
                <Link key={collection.id} href={`/collections/${collection.id}`}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start gap-2 ${isCollapsed ? 'justify-center px-2' : ''}`}
                  >
                    <Folder className="h-4 w-4 shrink-0" />
                    {!isCollapsed && (
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="truncate">{collection.name}</span>
                        {collection.isFavorite && <Star className="h-3 w-3 text-yellow-500 shrink-0" />}
                      </div>
                    )}
                  </Button>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent Section */}
        <div className="space-y-1">
          {!isCollapsed && (
            <p className="text-xs font-bold text-muted-foreground mb-2 px-2 uppercase tracking-wider">
              Recent
            </p>
          )}
          {recentCollections.map((collection) => (
            <Link key={`recent-${collection.id}`} href={`/collections/${collection.id}`}>
              <Button
                variant="ghost"
                className={`w-full justify-start gap-2 ${isCollapsed ? 'justify-center px-2' : ''}`}
              >
                <Clock className="h-4 w-4 shrink-0" />
                {!isCollapsed && (
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="truncate">{collection.name}</span>
                    {collection.isFavorite && <Star className="h-3 w-3 text-yellow-500 shrink-0" />}
                  </div>
                )}
              </Button>
            </Link>
          ))}
        </div>
      </nav>

      {/* User Section */}
      <div className="pt-4 border-t border-border shrink-0">
        <Link href="/profile" className="flex items-center gap-2 hover:bg-accent/50 rounded-lg p-2 transition-colors">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarImage src={currentUser.avatar} />
            <AvatarFallback>{currentUser.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{currentUser.name}</p>
              <p className="text-xs text-muted-foreground truncate">{currentUser.email}</p>
            </div>
          )}
        </Link>
      </div>
    </div>
  );
}

export function DesktopSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`hidden md:flex flex-col border-r border-border bg-background transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <SidebarContent isCollapsed={isCollapsed} onCollapse={() => setIsCollapsed(!isCollapsed)} />
    </aside>
  );
}

export function MobileSidebar({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9 md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <SidebarContent />
      </SheetContent>
    </Sheet>
  );
}