'use client';

import { items, collections } from '@/lib/mock-data';
import { StatsCards } from './stats-cards';
import { PinnedItems } from './pinned-items';
import { RecentCollections } from './recent-collections';
import { RecentItems } from './recent-items';

export function DashboardContent() {
  const totalItems = items.length;
  const totalCollections = collections.length;
  const favoriteItems = items.filter(i => i.isFavorite).length;
  const favoriteCollections = collections.filter(c => c.isFavorite).length;

  const pinnedItems = items.filter(i => i.isPinned);

  const recentCollections = [...collections].sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const recentItems = [...items]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);

  return (
    <div className="flex-1 p-4 md:p-6 overflow-y-auto">
      <h2 className="text-lg font-semibold mb-4">Dashboard</h2>

      <StatsCards
        totalItems={totalItems}
        totalCollections={totalCollections}
        favoriteItems={favoriteItems}
        favoriteCollections={favoriteCollections}
      />

      <PinnedItems items={pinnedItems} />

      <RecentCollections collections={recentCollections} items={items} />

      <RecentItems items={recentItems} />
    </div>
  );
}