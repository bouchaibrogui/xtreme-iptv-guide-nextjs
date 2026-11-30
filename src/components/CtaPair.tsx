import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * Stacked CTA pair — the site-wide rule: every CTA button group shows BOTH,
 * Buy on top and Free Trial directly underneath. Never a lone Buy or Trial
 * button in a CTA group. (The sticky header banner and the TrialBanner
 * sections are banners, not CTA groups, and stay trial-only.)
 * Buy opens WhatsApp with a buy message — the plan-specific message on
 * pricing rows (via buyHref), the generic "hello xtreme-iptv-guide.com,
 * I want to buy a subscription." everywhere else. Trial always opens with
 * "hello xtreme-iptv-guide.com, I want to start my 24-hour free trial."
 * Buy and Trial messages are never swapped. */
export default function CtaPair({
  buyHref = BUY_LINK,
  buyLabel = 'BUY NOW',
  trialLabel = 'START MY FREE 24-HOUR TRIAL',
  size = 'md',
  align = 'center',
  className = '',
}: {
  buyHref?: string;
  buyLabel?: string;
  trialLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  align?: 'center' | 'left';
  className?: string;
}) {
  const pad =
    size === 'sm'
      ? 'px-4 py-2 text-xs'
      : size === 'lg'
        ? 'px-7 py-3.5 text-base'
        : 'px-6 py-3 text-sm';
  return (
    <div
      data-cta-pair
      className={`flex w-full flex-col gap-2.5 ${align === 'center' ? 'mx-auto items-center' : 'items-stretch'} ${className}`}
    >
      <a
        href={buyHref}
        className={`w-full rounded-xl bg-teal-700 text-center font-bold text-white hover:bg-teal-800 ${pad}`}
      >
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`grad-btn pulse-glow w-full rounded-xl text-center font-bold ${pad}`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
