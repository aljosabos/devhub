'use client';

import { Pin } from "lucide-react";
import { ItemCard } from "./item-card";
import { itemTypes, collections } from '@/lib/mock-data';

interface PinnedItemsProps {
  items: Array<{
    id: string;
    title: string;
    description?: string | null;
    isFavorite: boolean;
    isPinned: boolean;
    typeId: string;
    collectionId: string | null;
    createdAt: string;
  }>;
}

export function PinnedItems({ items }: PinnedItemsProps) {
  if (items.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Pin className="h-4 w-4 text-muted-foreground" />
        <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Pinned</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const type = itemTypes.find(t => t.id === item.typeId);
          const collection = collections.find(c => c.id === item.collectionId);
          return (
            <ItemCard
              key={item.id}
              item={item}
              typeIcon={type?.icon}
              collectionName={collection?.name}
              showDate={false}
            />
          );
        })}
      </div>
    </div>
  );
}