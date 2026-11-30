import { TRIAL_LINK } from '@/lib/site';

/**
 * TrialBanner is a banner, not a CTA group — it stays trial-only, like the
 * sticky header banner. Every page that uses it also carries a stacked
 * Buy + Trial pair elsewhere (pricing, install guide, reseller packs,
 * article CTAs, footer).
 */
export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card, no risk, no pressure: test the real service on your own TV, see the quality with your own eyes, and pay only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="rounded-2xl bg-slate-900 p-8 text-center sm:p-10">
        <p className="text-sm font-bold tracking-[0.25em] text-teal-300">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-white">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">{text}</p>
        <a href={TRIAL_LINK} className="grad-btn pulse-glow mt-6 inline-block rounded-xl px-7 py-3 font-bold">
          START MY FREE 24-HOUR TRIAL — NO CARD NEEDED
        </a>
        <p className="mt-4 text-xs text-slate-400">
          ✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime
        </p>
      </div>
    </section>
  );
}
