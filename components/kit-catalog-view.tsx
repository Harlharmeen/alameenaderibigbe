'use client';

import { useState } from 'react';
import KitCard from './kit-card';
import type { BrandAssetKit, KitCategory } from '../data/brand-asset-kits';

interface KitCatalogViewProps {
  categories: KitCategory[];
  kits: BrandAssetKit[];
}

export default function KitCatalogView({ categories, kits }: KitCatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | KitCategory>('ALL');

  const visibleKits =
    selectedCategory === 'ALL'
      ? kits
      : kits.filter((kit) => kit.category === selectedCategory);

  return (
    <div id="browse-kits" className="scroll-mt-24 space-y-10">
      {/* Industry / Category Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[color:var(--line)] pb-6">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter asset kits by industry"
        >
          <span className="mr-1 text-xs font-semibold uppercase tracking-[0.1em] text-[color:var(--muted)]">
            Industry:
          </span>

          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            aria-pressed={selectedCategory === 'ALL'}
            className={`tab-btn ${selectedCategory === 'ALL' ? 'is-active' : ''}`}
          >
            <span>All Kits</span>
            <span className="mono text-[11px] opacity-70">({kits.length})</span>
          </button>

          {categories.map((category) => {
            const count = kits.filter((kit) => kit.category === category).length;
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`tab-btn ${isActive ? 'is-active' : ''}`}
              >
                <span>{category}</span>
                <span className="mono text-[11px] opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        <p className="mono text-xs text-[color:var(--muted)]">
          Showing {visibleKits.length} of {kits.length} curated kits
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {visibleKits.map((kit) => (
          <KitCard key={kit.slug} kit={kit} />
        ))}
      </div>
    </div>
  );
}
