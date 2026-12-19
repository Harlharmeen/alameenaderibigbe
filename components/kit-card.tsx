import Image from 'next/image';
import Link from 'next/link';
import type { BrandAssetKit } from '../data/brand-asset-kits';

interface KitCardProps {
  kit: BrandAssetKit;
}

export default function KitCard({ kit }: KitCardProps) {
  return (
    <Link
      href={`/brand-asset-kits/${kit.slug}`}
      className="project-card group flex flex-col justify-between overflow-hidden rounded-[20px] border border-[color:var(--line)] bg-[color:var(--surface)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[color:var(--border-strong)] hover:shadow-xl"
    >
      <div>
        {/* Composed 16:9 Thumbnail */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[color:var(--line)] bg-[color:var(--card)]">
          <Image
            src={kit.heroImage}
            alt={kit.heroAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15 opacity-75 transition-opacity duration-300 group-hover:opacity-90" />

          {/* Category Tag */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4">
            <span className="rounded-full bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              {kit.category}
            </span>
            {kit.offerBadge && (
              <span className="rounded-full bg-[color:var(--brand-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[color:var(--on-brand-accent)] shadow-sm">
                End-of-Year Offer
              </span>
            )}
          </div>

          {/* Hover Preview Pill */}
          <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-black shadow-lg">
              <span>Explore kit</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-xl font-extrabold tracking-tight text-[color:var(--fg)] transition group-hover:text-[color:var(--accent)]">
              {kit.name}
            </h3>

            {/* Confirmed Pricing */}
            <div className="flex items-baseline gap-2">
              {kit.originalPriceDisplay && (
                <span className="mono text-xs text-[color:var(--text-tertiary)] line-through">
                  {kit.originalPriceDisplay}
                </span>
              )}
              <span className="mono text-sm font-bold text-[color:var(--fg)]">
                {kit.priceDisplay}
              </span>
            </div>
          </div>

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-[color:var(--muted)]">
            {kit.shortDescription}
          </p>

          {/* Compact Facts */}
          <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-[color:var(--border-subtle)] pt-4 text-xs">
            <div>
              <dt className="mono text-[10px] uppercase tracking-wider text-[color:var(--text-tertiary)]">
                Concepts
              </dt>
              <dd className="mt-1 font-semibold text-[color:var(--fg)]">
                {kit.conceptCount} sets ({kit.totalFilesCount} files)
              </dd>
            </div>
            <div>
              <dt className="mono text-[10px] uppercase tracking-wider text-[color:var(--text-tertiary)]">
                Format
              </dt>
              <dd className="mt-1 font-semibold text-[color:var(--fg)]">
                Publish-ready JPG
              </dd>
            </div>
            <div>
              <dt className="mono text-[10px] uppercase tracking-wider text-[color:var(--text-tertiary)]">
                Includes
              </dt>
              <dd className="mt-1 font-semibold text-[color:var(--fg)]">
                {kit.hasCarouselsAndSeries ? 'Carousels & series' : 'Single posts'}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Single Primary Card Footer CTA */}
      <div className="flex items-center justify-between border-t border-[color:var(--border-subtle)] bg-[color:var(--card)] px-6 py-4 sm:px-7">
        <span className="text-xs font-medium text-[color:var(--muted)]">
          Built for {kit.brandName}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--fg)] transition group-hover:translate-x-1 group-hover:text-[color:var(--accent)]">
          <span>Explore kit</span>
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
