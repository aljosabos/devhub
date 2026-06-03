'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Star } from "lucide-react";

interface RecentCollectionsProps {
  collections: Array<{
    id: string;
    name: string;
    description?: string | null;
    isFavorite: boolean;
    createdAt: string;
  }>;
  items: Array<{ collectionId: string | null }>;
}

export function RecentCollections({ collections, items }: RecentCollectionsProps) {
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
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Recent Collections</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {collections.map((collection) => {
          const itemCount = items.filter(i => i.collectionId === collection.id).length;
          return (
            <Link key={collection.id} href={`/collections/${collection.id}`}>
              <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full flex flex-col">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base font-medium truncate">{collection.name}</CardTitle>
                    {collection.isFavorite && <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 shrink-0" />}
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  {collection.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">{collection.description}</p>
                  )}
                  <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                    <span>{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
                    <span>{formatDate(collection.createdAt)}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}