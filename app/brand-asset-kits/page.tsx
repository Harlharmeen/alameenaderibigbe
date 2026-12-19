import type { Metadata } from 'next';
import Link from 'next/link';
import KitCatalogView from '../../components/kit-catalog-view';
import {
  getActiveKitCategories,
  getPublishedKits,
} from '../../data/brand-asset-kits';

const pageTitle = 'Brand Asset Kits';
const pageDescription =
  'Explore curated marketing asset kits designed to help businesses communicate consistently, stay visible and promote what they do.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: `${pageTitle} — Al-ameen Aderibigbe`,
    description: pageDescription,
    url: 'https://alameenaderibigbe.site/brand-asset-kits',
    type: 'website',
    images: [
      {
        url: '/Open-graph-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Brand Asset Kits — Al-ameen Aderibigbe',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${pageTitle} — Al-ameen Aderibigbe`,
    description: pageDescription,
    images: ['/Open-graph-image.jpg'],
  },
};

const valueProps = [
  {
    title: 'Brand consistency',
    description:
      'Coordinated designs follow one logo lockup, colour palette, and typographic voice so feeds stay recognisable.',
  },
  {
    title: 'Time efficiency',
    description:
      'A planned collection removes blank-page guesswork when preparing weekly posts, guides, and promotions.',
  },
  {
    title: 'Content variety',
    description:
      'Balances awareness, customer education, service clarity, and seasonal greetings across multiple formats.',
  },
  {
    title: 'Strategic purpose',
    description:
      'Every asset is planned around a real business goal, audience question, and clear communication role.',
  },
  {
    title: 'Ready-to-publish convenience',
    description:
      'Organised, high-resolution JPG exports are easy to locate and schedule right after download.',
  },
  {
    title: 'Longer-term usefulness',
    description:
      'Evergreen carousels and service posters remain reusable year-round; seasonal pieces are clearly marked time-specific.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Browse',
    description:
      'Filter curated collections by industry to find the brand asset kit built around your business context.',
  },
  {
    step: '02',
    title: 'Preview',
    description:
      'Inspect full-size watermarked previews, swipe through multi-slide carousels, and review the strategic breakdown.',
  },
  {
    step: '03',
    title: 'Purchase',
    description:
      'Complete payment securely through Selar using the kit’s direct checkout button.',
  },
  {
    step: '04',
    title: 'Receive files',
    description:
      'Access your organised digital download folder containing clean, publish-ready exports free of the copyright stamp.',
  },
];

const catalogFaqs = [
  {
    question: 'What formats and quality are included in a Brand Asset Kit?',
    answer:
      'Each kit delivers high-resolution, publish-ready JPG graphics sized in 4:5 social portrait format (2160 × 2700 px for Cellowatt; 1080 × 1350 px for GREY), grouped cleanly by campaign, carousel, and post sequence.',
  },
  {
    question: 'Do the downloaded files still have the copyright stamp?',
    answer:
      'No. The AL-AMEEN A. copyright seal is applied strictly to website gallery previews. Purchased download packages contain clean exports without the stamp.',
  },
  {
    question: 'Who are these kits licensed for?',
    answer:
      'These collections are designed around specific client brand identities (Cellowatt Solar Solutions and GREY Chemicals & Fumigation Services) and are intended for those featured brands or expressly authorised usage—not generic multi-brand resale.',
  },
  {
    question: 'How are files delivered and supported after checkout?',
    answer:
      'Purchases are processed through Selar, which unlocks configured digital delivery or private folder access right after payment. Need customisations or help with your download? Reach out anytime through the contact section.',
  },
];

export default function BrandAssetKitsPage() {
  const kits = getPublishedKits();
  const activeCategories = getActiveKitCategories();

  return (
    <main className="container py-20 md:py-28">
      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="max-w-4xl reveal">
        <p className="eyebrow">Brand Asset Kits · Curated Catalogue</p>
        <h1 className="display mt-6 text-5xl font-extrabold sm:text-7xl md:text-8xl">
          Ready-to-use content, built around your brand.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[color:var(--muted)]">
          Explore curated marketing asset kits designed to help businesses
          communicate consistently, stay visible and promote what they do.
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[color:var(--muted)]">
          More than a folder of graphics — every collection is planned around a
          real business, audience and marketing goal, then designed to work as
          one recognisable system.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#browse-kits" className="cta-primary">
            <span>Browse available kits</span>
            <span className="cta-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
          <Link href="/#contact" className="cta-secondary">
            <span>Request a custom kit</span>
            <span className="cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>

      {/* =====================================================
          CATEGORY FILTER & PRODUCT GRID
      ===================================================== */}
      <section className="mt-20">
        <KitCatalogView categories={activeCategories} kits={kits} />
      </section>

      {/* =====================================================
          VALUE PROPOSITION
      ===================================================== */}
      <section className="mt-28 border-t border-[color:var(--line)] pt-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Why Coordinated Kits</p>
          <h2 className="display mt-4 text-3xl font-extrabold md:text-5xl">
            Stay visible, communicate consistently, spend less time guessing.
          </h2>
          <p className="mt-5 text-sm leading-7 text-[color:var(--muted)]">
            Every collection is built to simplify day-to-day brand communication
            with clear visual hierarchy and purposeful variety across posts,
            carousels, and series.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {valueProps.map((item) => (
            <div
              key={item.title}
              className="rounded-[20px] border border-[color:var(--line)] bg-[color:var(--card)] p-7"
            >
              <h3 className="text-base font-bold tracking-tight text-[color:var(--fg)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-[color:var(--muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}
      <section className="mt-28 border-t border-[color:var(--line)] pt-20">
        <div className="max-w-2xl">
          <p className="eyebrow">How It Works</p>
          <h2 className="display mt-4 text-3xl font-extrabold md:text-5xl">
            From preview to publish-ready delivery.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-[20px] border border-[color:var(--line)] bg-[color:var(--surface)] p-6"
            >
              <span className="mono text-xs font-bold text-[color:var(--accent)]">
                {item.step}
              </span>
              <h3 className="mt-3 text-lg font-extrabold tracking-tight text-[color:var(--fg)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          FAQ & LICENCE OVERVIEW
      ===================================================== */}
      <section className="mt-28 border-t border-[color:var(--line)] pt-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">FAQ & Licence Notes</p>
            <h2 className="display mt-4 text-3xl font-extrabold md:text-5xl">
              Clear rights, clean exports, direct delivery.
            </h2>
            <p className="mt-5 text-sm leading-6 text-[color:var(--muted)]">
              Everything you need to know about file specifications, preview
              copyright protection, permitted use, and Selar delivery.
            </p>
          </div>

          <div className="divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]">
            {catalogFaqs.map((faq) => (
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
    </main>
  );
}
