import Link from 'next/link';

interface KitPurchaseButtonProps {
  selarUrl: string;
  kitName: string;
  priceDisplay: string;
  label?: string;
}

export default function KitPurchaseButton({
  selarUrl,
  kitName,
  priceDisplay,
  label = 'Get this asset kit',
}: KitPurchaseButtonProps) {
  const hasLiveSelarUrl = selarUrl.trim().startsWith('http');

  if (hasLiveSelarUrl) {
    return (
      <div className="flex flex-col items-start gap-2">
        <a
          href={selarUrl.trim()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} for ${kitName} (${priceDisplay}) on Selar`}
          className="cta-primary"
        >
          <span>
            {label} — {priceDisplay}
          </span>
          <span className="cta-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <p className="mono text-[11px] text-[color:var(--muted)]">
          External checkout via Selar · Instant digital delivery after payment
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-2.5">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Selar checkout link pending setup"
          className="cta-primary cursor-not-allowed opacity-70"
        >
          <span>
            {label} — {priceDisplay}
          </span>
          <span aria-hidden="true">↗</span>
        </button>

        <Link href="/#contact" className="cta-secondary">
          <span>Request direct access</span>
          <span className="cta-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
      <p className="mono text-[11px] text-[color:var(--muted)]">
        Selar checkout link pending final product activation · Or request direct
        delivery via contact
      </p>
    </div>
  );
}
