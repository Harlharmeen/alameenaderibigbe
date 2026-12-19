import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, FileCheck2, ShieldAlert, Sparkles } from 'lucide-react';
import KitPreviewGallery from '../../../components/kit-preview-gallery';
import KitPurchaseButton from '../../../components/kit-purchase-button';
import { getPublishedKits } from '../../../data/brand-asset-kits';

export function generateStaticParams() {
  return getPublishedKits().map((kit) => ({ slug: kit.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const kit = getPublishedKits().find((item) => item.slug === slug);

  if (!kit) {
    return {
      title: 'Asset Kit Not Found',
    };
  }

  return {
    title: `${kit.name} — Brand Asset Kits`,
    description: kit.shortDescription,
    openGraph: {
      title: `${kit.name} — Al-ameen Aderibigbe`,
      description: kit.shortDescription,
      url: `https://alameenaderibigbe.site/brand-asset-kits/${kit.slug}`,
      type: 'website',
      images: [
        {
          url: kit.heroImage,
          width: 1200,
          height: 630,
          alt: kit.heroAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${kit.name} — Al-ameen Aderibigbe`,
      description: kit.shortDescription,
      images: [kit.heroImage],
    },
  };
}

export default async function BrandAssetKitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const published = getPublishedKits();
  const kitIndex = published.findIndex((item) => item.slug === slug);
  const kit = published[kitIndex];

  if (!kit) return notFound();

  const otherKits = published.filter((item) => item.slug !== kit.slug);
  const totalSlidesAndPosts = kit.assets.reduce(
    (sum, item) => sum + item.previewImages.length,
    0
  );

  return (
    <main>
      {/* =====================================================
          PRODUCT HERO
      ===================================================== */}
      <section className="container pt-16 pb-20 md:pt-24 md:pb-24">
        <Link
          href="/brand-asset-kits"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[color:var(--muted)] transition hover:text-[color:var(--fg)]"
        >
          <span aria-hidden="true">←</span> Back to Brand Asset Kits
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs">
          <span className="rounded-full border border-[color:var(--line)] bg-[color:var(--card)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[color:var(--fg)]">
            {kit.category}
          </span>
          <span className="rounded-full border border-[color:var(--line)] px-3 py-1 text-[11px] font-medium text-[color:var(--muted)]">
            {kit.industry}
          </span>
          {kit.offerBadge && (
            <span className="rounded-full bg-[color:var(--brand-accent-soft)] px-3 py-1 text-[11px] font-bold text-[color:var(--on-brand-accent)]">
              {kit.offerBadge}
            </span>
          )}
        </div>

        <h1 className="display mt-6 max-w-5xl text-5xl font-extrabold sm:text-7xl md:text-8xl">
          {kit.name}
        </h1>

        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[color:var(--muted)] md:text-xl">
          {kit.shortDescription}
        </p>

        {/* Pricing Callout + Primary Action CTAs */}
        <div className="mt-10 rounded-[20px] border border-[color:var(--line)] bg-[color:var(--card)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="eyebrow">Package Investment</p>
              <div className="mt-2 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-extrabold tracking-tight text-[color:var(--fg)] sm:text-4xl">
                  {kit.priceDisplay}
                </span>
                {kit.originalPriceDisplay && (
                  <span className="mono text-base text-[color:var(--text-tertiary)] line-through">
                    {kit.originalPriceDisplay}
                  </span>
                )}
              </div>
              {kit.offerNote && (
                <p className="mt-2 max-w-xl text-xs leading-5 text-[color:var(--muted)]">
                  {kit.offerNote}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-start gap-4">
              <KitPurchaseButton
                selarUrl={kit.selarUrl}
                kitName={kit.name}
                priceDisplay={kit.priceDisplay}
                label="Get this asset kit"
              />
              <a href="#preview-gallery" className="cta-secondary">
                <span>View the full preview</span>
                <span className="cta-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Specs Matrix */}
        <div className="mt-12 grid gap-8 border-y border-[color:var(--line)] py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="eyebrow">Built Around</p>
            <p className="mt-2 text-sm font-bold text-[color:var(--fg)]">
              {kit.brandName}
            </p>
          </div>
          <div>
            <p className="eyebrow">Collection Volume</p>
            <p className="mt-2 text-sm font-bold text-[color:var(--fg)]">
              {kit.conceptCount} Concepts · {totalSlidesAndPosts} Visual Assets
            </p>
          </div>
          <div>
            <p className="eyebrow">Export Specs</p>
            <p className="mt-2 text-sm font-bold text-[color:var(--fg)]">
              {kit.keyFormatsSummary}
            </p>
          </div>
          <div>
            <p className="eyebrow">Delivery Status</p>
            <p className="mt-2 text-sm font-bold text-[color:var(--fg)]">
              Unwatermarked _FINAL JPGs
            </p>
          </div>
        </div>

        {/* Hero Composite Showcase */}
        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-[color:var(--line)] bg-[color:var(--card)] shadow-2xl">
          <Image
            src={kit.heroImage}
            alt={kit.heroAlt}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1180px"
            className="object-cover"
          />
        </div>

        {kit.relatedCaseStudySlug && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-[color:var(--line)] bg-[color:var(--surface)] px-5 py-3.5 text-xs">
            <span className="text-[color:var(--muted)]">
              Want to explore the brand identity strategy behind these assets?
            </span>
            <Link
              href={`/projects/${kit.relatedCaseStudySlug}`}
              className="font-bold text-[color:var(--fg)] underline decoration-[color:var(--line)] underline-offset-4 transition hover:text-[color:var(--accent)]"
            >
              Read the {kit.brandName} Case Study →
            </Link>
          </div>
        )}
      </section>

      {/* =====================================================
          BUNDLE OVERVIEW & CREATIVE THINKING
      ===================================================== */}
      <section className="border-t border-[color:var(--line)] bg-[color:var(--card)]/40 py-20">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Bundle Overview</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              What this collection helps the business communicate.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[color:var(--muted)]">
              {kit.longDescription}
            </p>
          </div>

          <div className="rounded-[20px] border border-[color:var(--line)] bg-[color:var(--surface)] p-7 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[color:var(--accent)]">
              <Sparkles className="size-4" />
              <span>Creative Thinking & Strategy</span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-[color:var(--muted)]">
              {kit.creativeOverview}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHAT IS INCLUDED (ITEMISED INVENTORY)
      ===================================================== */}
      <section className="container py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">What Is Included</p>
          <h2 className="display mt-3 text-3xl font-extrabold md:text-5xl">
            Every asset concept, mapped and ready.
          </h2>
          <p className="mt-4 text-sm leading-6 text-[color:var(--muted)]">
            {totalSlidesAndPosts} clean, publish-ready JPG graphics organised
            across {kit.conceptCount} structured communication concepts.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[20px] border border-[color:var(--line)] bg-[color:var(--surface)]">
          <div className="divide-y divide-[color:var(--line)]">
            {kit.assets.map((asset) => (
              <div
                key={asset.id}
                className="grid gap-4 p-5 sm:grid-cols-[0.9fr_1.4fr_0.8fr] sm:items-center sm:px-7"
              >
                <div>
                  <span className="mono text-[11px] font-bold uppercase tracking-wider text-[color:var(--accent)]">
                    {asset.assetNumber} · {asset.type}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[color:var(--fg)]">
                    {asset.title}
                  </h3>
                </div>

                <p className="text-sm leading-6 text-[color:var(--muted)]">
                  {asset.objective}
                </p>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <span className="mono rounded-full border border-[color:var(--line)] bg-[color:var(--card)] px-3 py-1 text-[11px] font-medium text-[color:var(--fg)]">
                    {asset.deliverables}
                  </span>
                  {asset.seasonal ? (
                    <span className="rounded-full border border-[color:var(--warning-border)] bg-[color:var(--warning-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[color:var(--warning)]">
                      Time-specific
                    </span>
                  ) : (
                    <span className="rounded-full border border-[color:var(--success-border)] bg-[color:var(--success-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[color:var(--success)]">
                      Evergreen
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          VISUAL PREVIEW GALLERY
      ===================================================== */}
      <section className="border-t border-[color:var(--line)] bg-[color:var(--card)]/30 py-20">
        <div className="container">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Visual Preview Gallery</p>
            <h2 className="display mt-3 text-3xl font-extrabold md:text-5xl">
              Inspect every slide and campaign piece.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[color:var(--muted)]">
              Swipe through multi-slide carousels, inspect coordinated campaigns
              side-by-side, or open any design in full-screen preview mode.
            </p>
          </div>

          <KitPreviewGallery brandName={kit.brandName} assets={kit.assets} />
        </div>
      </section>

      {/* =====================================================
          PRACTICAL BENEFITS
      ===================================================== */}
      <section className="container py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Practical Benefits</p>
          <h2 className="display mt-3 text-3xl font-extrabold md:text-5xl">
            Built for consistent day-to-day publishing.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {kit.benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-[20px] border border-[color:var(--line)] bg-[color:var(--card)] p-6"
            >
              <CheckCircle2 className="size-5 text-[color:var(--accent)]" />
              <h3 className="mt-4 text-base font-bold text-[color:var(--fg)]">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          USAGE, LICENCE & DELIVERY
      ===================================================== */}
      <section className="border-t border-[color:var(--line)] bg-[color:var(--card)]/40 py-20">
        <div className="container grid gap-8 lg:grid-cols-2">
          <div className="rounded-[20px] border border-[color:var(--line)] bg-[color:var(--surface)] p-7 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[color:var(--fg)]">
              <FileCheck2 className="size-4 text-[color:var(--accent)]" />
              <span>Included Deliverables & Format</span>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[color:var(--muted)]">
              {kit.includedFiles.map((fileItem) => (
                <li key={fileItem} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                  <span>{fileItem}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-[color:var(--line)] pt-5 text-xs leading-5 text-[color:var(--muted)]">
              <strong className="font-semibold text-[color:var(--fg)]">
                Source file status:{' '}
              </strong>
              {kit.editableSourceNote}
            </p>
          </div>

          <div className="rounded-[20px] border border-[color:var(--line)] bg-[color:var(--surface)] p-7 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[color:var(--fg)]">
              <ShieldAlert className="size-4 text-[color:var(--accent)]" />
              <span>Licence & Post-Payment Delivery</span>
            </div>
            <div className="mt-5 space-y-5 text-sm leading-6 text-[color:var(--muted)]">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--fg)]">
                  Usage & Brand Scope
                </h3>
                <p className="mt-1.5">{kit.licenceSummary}</p>
              </div>
              <div className="border-t border-[color:var(--line)] pt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--fg)]">
                  Selar Checkout & Download Delivery
                </h3>
                <p className="mt-1.5">{kit.deliverySummary}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          KIT FAQ
      ===================================================== */}
      <section className="container py-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Frequently Asked</p>
            <h2 className="display mt-3 text-3xl font-extrabold md:text-5xl">
              Questions about this kit.
            </h2>
          </div>

          <div className="divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]">
            {kit.faqs.map((faq) => (
              <div key={faq.question} className="py-6">
                <h3 className="text-base font-bold text-[color:var(--fg)]">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[color:var(--muted)]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          PURCHASE CTA BAND
      ===================================================== */}
      <section className="container pb-24">
        <div className="rounded-[20px] border border-[color:var(--line)] bg-[color:var(--card)] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow">Ready to Publish</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                Get the {kit.name}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                Includes {totalSlidesAndPosts} clean, unwatermarked JPG graphics
                across {kit.conceptCount} planned concepts. {kit.offerNote}
              </p>
            </div>

            <div className="shrink-0">
              <KitPurchaseButton
                selarUrl={kit.selarUrl}
                kitName={kit.name}
                priceDisplay={kit.priceDisplay}
                label="Get this asset kit"
              />
            </div>
          </div>

          {otherKits.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--line)] pt-6 text-xs">
              <span className="text-[color:var(--muted)]">
                Also in Brand Asset Kits:
              </span>
              <div className="flex flex-wrap gap-4">
                {otherKits.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/brand-asset-kits/${other.slug}`}
                    className="font-bold text-[color:var(--fg)] underline decoration-[color:var(--line)] underline-offset-4 transition hover:text-[color:var(--accent)]"
                  >
                    {other.name} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
