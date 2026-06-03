'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Folder } from "lucide-react";

interface ItemCardProps {
  item: {
    id: string;
    title: string;
    description?: string | null;
    isFavorite: boolean;
    isPinned: boolean;
    typeId: string;
    collectionId: string | null;
    createdAt: string;
  };
  typeIcon?: string;
  collectionName?: string;
  showDate?: boolean;
}

export function ItemCard({ item, typeIcon, collectionName, showDate = true }: ItemCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <Link href={`/items/${item.id}`}>
      <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full flex flex-col">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm">{typeIcon}</span>
              <CardTitle className="text-base font-medium truncate">{item.title}</CardTitle>
            </div>
            {item.isFavorite && <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 shrink-0" />}
          </div>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-between">
          {item.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
            {showDate && <span>{formatDate(item.createdAt)}</span>}
            {showDate && collectionName && <span>•</span>}
            {collectionName && (
              <div className="flex items-center gap-1 truncate">
                <Folder className="h-3 w-3 shrink-0" />
                <span className="truncate">{collectionName}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}