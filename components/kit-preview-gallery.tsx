'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Layers, ShieldCheck, X } from 'lucide-react';
import type { KitAssetItem } from '../data/brand-asset-kits';

interface KitPreviewGalleryProps {
  brandName: string;
  assets: KitAssetItem[];
}

type AssetFilter = 'ALL' | 'Carousel' | 'Campaigns' | 'Single Post' | 'Seasonal';

function AssetPreviewCard({
  asset,
  brandName,
  onOpenLightbox,
}: {
  asset: KitAssetItem;
  brandName: string;
  onOpenLightbox: (asset: KitAssetItem, slideIndex: number) => void;
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const total = asset.previewImages.length;
  const activeSlide = asset.previewImages[slideIndex] || asset.previewImages[0];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % total);
  };

  return (
    <article
      className="flex flex-col justify-between overflow-hidden rounded-[20px] border border-[color:var(--line)] bg-[color:var(--surface)]"
      onKeyDown={(e) => {
        if (total <= 1) return;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNext();
        }
      }}
    >
      {/* Instagram-inspired Responsive Card Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[color:var(--border-subtle)] px-5 py-3.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[color:var(--line)] bg-[color:var(--card)] text-[10px] font-extrabold text-[color:var(--fg)]">
            {asset.assetNumber.replace('Asset ', '')}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[color:var(--fg)]">
              {brandName}
            </p>
            <p className="mono truncate text-[10px] text-[color:var(--muted)]">
              {asset.assetNumber} · {asset.type}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {asset.seasonal && (
            <span className="rounded-full border border-[color:var(--warning-border)] bg-[color:var(--warning-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[color:var(--warning)]">
              Time-specific
            </span>
          )}
          {total > 1 && (
            <span className="mono rounded-full border border-[color:var(--line)] bg-[color:var(--card)] px-2.5 py-0.5 text-[10px] font-semibold text-[color:var(--fg)]">
              {String(slideIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          )}
        </div>
      </div>

      {/* Main Artwork Frame (4:5 portrait) */}
      <div
        className="group relative aspect-[4/5] w-full select-none overflow-hidden bg-[color:var(--card)]"
        onContextMenu={(e) => e.preventDefault()}
      >
        <Image
          src={activeSlide.src}
          alt={activeSlide.alt}
          fill
          draggable={false}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 540px"
          className="object-cover transition-transform duration-500"
        />

        {/* Subtle Protective Overlay Label */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 via-black/15 to-transparent px-4 py-3 text-[10px] text-white/85"
        >
          <span className="truncate font-medium">{activeSlide.label}</span>
          <span className="mono ml-2 shrink-0 opacity-80">Preview</span>
        </div>

        {/* Multi-Slide Controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous visual in ${asset.title}`}
              className="absolute left-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/80"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next visual in ${asset.title}`}
              className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/80"
            >
              <ChevronRight className="size-4" />
            </button>
          </>
        )}

        {/* View Full Preview Button */}
        <button
          type="button"
          onClick={() => onOpenLightbox(asset, slideIndex)}
          className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-black/85"
        >
          <Expand className="size-3.5" />
          <span>View full preview</span>
        </button>
      </div>

      {/* Multi-piece Strip (for Carousel / Coordinated Campaign / Series) */}
      {total > 1 && (
        <div className="border-t border-[color:var(--border-subtle)] bg-[color:var(--card)] px-4 py-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {asset.previewImages.map((img, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Select ${img.label}`}
                  aria-current={active ? 'true' : undefined}
                  className={`relative aspect-[4/5] w-11 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    active
                      ? 'border-[color:var(--accent)] ring-2 ring-[color:var(--accent)]/30'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    sizes="60px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Strategic Details Footer */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-[color:var(--fg)]">
            {asset.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            {asset.objective}
          </p>
          <p className="mt-3 border-l-2 border-[color:var(--accent)] pl-3 text-xs leading-5 text-[color:var(--muted)]">
            <strong className="font-semibold text-[color:var(--fg)]">
              Creative thinking:{' '}
            </strong>
            {asset.creativeThinking}
          </p>
          {asset.seasonal && asset.seasonalNote && (
            <p className="mt-3 text-xs font-medium text-[color:var(--warning)]">
              {asset.seasonalNote}
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[color:var(--border-subtle)] pt-4 text-xs">
          <span className="mono text-[11px] text-[color:var(--muted)]">
            {asset.deliverables} · {asset.dimensions}
          </span>
          <button
            type="button"
            onClick={() => onOpenLightbox(asset, slideIndex)}
            className="font-bold text-[color:var(--fg)] underline decoration-[color:var(--line)] underline-offset-4 transition hover:text-[color:var(--accent)]"
          >
            View the full preview
          </button>
        </div>
      </div>
    </article>
  );
}

export default function KitPreviewGallery({
  brandName,
  assets,
}: KitPreviewGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<AssetFilter>('ALL');
  const [lightboxState, setLightboxState] = useState<{
    asset: KitAssetItem;
    index: number;
  } | null>(null);

  const filteredAssets = useMemo(() => {
    if (activeFilter === 'ALL') return assets;
    if (activeFilter === 'Carousel') {
      return assets.filter((a) => a.type === 'Carousel');
    }
    if (activeFilter === 'Campaigns') {
      return assets.filter(
        (a) => a.type === 'Coordinated Campaign' || a.type === 'Series'
      );
    }
    if (activeFilter === 'Single Post') {
      return assets.filter((a) => a.type === 'Single Post');
    }
    return assets.filter((a) => Boolean(a.seasonal));
  }, [activeFilter, assets]);

  const counts = useMemo(
    () => ({
      ALL: assets.length,
      Carousel: assets.filter((a) => a.type === 'Carousel').length,
      Campaigns: assets.filter(
        (a) => a.type === 'Coordinated Campaign' || a.type === 'Series'
      ).length,
      'Single Post': assets.filter((a) => a.type === 'Single Post').length,
      Seasonal: assets.filter((a) => Boolean(a.seasonal)).length,
    }),
    [assets]
  );

  const filterOptions: { key: AssetFilter; label: string }[] = [
    { key: 'ALL', label: 'All Collections' },
    { key: 'Carousel', label: 'Carousels' },
    { key: 'Campaigns', label: 'Campaigns & Series' },
    { key: 'Single Post', label: 'Single Posts' },
    { key: 'Seasonal', label: 'Time-Specific / Seasonal' },
  ].filter((opt) => counts[opt.key as AssetFilter] > 0) as {
    key: AssetFilter;
    label: string;
  }[];

  const closeLightbox = useCallback(() => setLightboxState(null), []);

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxState((prev) => {
        if (!prev) return null;
        const len = prev.asset.previewImages.length;
        return {
          asset: prev.asset,
          index: (prev.index + delta + len) % len,
        };
      });
    },
    []
  );

  useEffect(() => {
    if (!lightboxState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState, closeLightbox, stepLightbox]);

  return (
    <div id="preview-gallery" className="scroll-mt-24 space-y-8">
      {/* Preview Protection Notice & Format Filters */}
      <div className="flex flex-col gap-4 rounded-[20px] border border-[color:var(--line)] bg-[color:var(--card)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[color:var(--accent)]" />
          <p className="text-xs leading-5 text-[color:var(--muted)]">
            <strong className="font-semibold text-[color:var(--fg)]">
              Protected Preview Gallery:
            </strong>{' '}
            Displayed previews carry an anti-reuse copyright seal. Purchased
            download files are completely free of the stamp.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (assets[0]) {
              setLightboxState({ asset: assets[0], index: 0 });
            }
          }}
          className="cta-secondary shrink-0 !min-h-[40px] !px-4 !text-xs"
        >
          <Layers className="size-3.5" />
          <span>View the full preview</span>
        </button>
      </div>

      {/* Filter Pills */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter visual previews by format"
      >
        {filterOptions.map((opt) => {
          const active = activeFilter === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => setActiveFilter(opt.key)}
              aria-pressed={active}
              className={`tab-btn ${active ? 'is-active' : ''}`}
            >
              <span>{opt.label}</span>
              <span className="mono text-[11px] opacity-70">
                ({counts[opt.key]})
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Preview Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {filteredAssets.map((asset) => (
          <AssetPreviewCard
            key={asset.id}
            asset={asset}
            brandName={brandName}
            onOpenLightbox={(targetAsset, slideIdx) =>
              setLightboxState({ asset: targetAsset, index: slideIdx })
            }
          />
        ))}
      </div>

      {/* Full Preview Modal Lightbox */}
      {lightboxState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxState.asset.title} full preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[20px] border border-white/15 bg-[#17110f] text-[#f7f0ea] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <p className="mono text-[11px] uppercase tracking-wider text-white/60">
                  {lightboxState.asset.assetNumber} · {lightboxState.asset.type} ·{' '}
                  {String(lightboxState.index + 1).padStart(2, '0')} /{' '}
                  {String(lightboxState.asset.previewImages.length).padStart(2, '0')}
                </p>
                <h4 className="truncate text-sm font-bold sm:text-base">
                  {lightboxState.asset.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close full preview"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Modal Preview Image */}
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md flex-1 overflow-hidden bg-black/40 my-4">
              <Image
                src={
                  lightboxState.asset.previewImages[lightboxState.index]?.src ||
                  lightboxState.asset.previewImages[0].src
                }
                alt={
                  lightboxState.asset.previewImages[lightboxState.index]?.alt ||
                  lightboxState.asset.title
                }
                fill
                draggable={false}
                sizes="(max-width: 768px) 92vw, 480px"
                className="object-contain"
              />

              {lightboxState.asset.previewImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous preview slide"
                    className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white transition hover:bg-black/90"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next preview slide"
                    className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white transition hover:bg-black/90"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>

            {/* Modal Slide Selector & Footer Note */}
            <div className="border-t border-white/10 px-5 py-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-white/75">
                  {lightboxState.asset.previewImages[lightboxState.index]?.label}
                </p>
                <p className="mono text-[11px] text-white/55">
                  Use ← / → keys to navigate · Esc to close
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
