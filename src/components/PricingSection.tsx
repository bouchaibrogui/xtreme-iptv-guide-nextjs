'use client';

import { useState } from 'react';
import CtaPair from '@/components/CtaPair';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS, buyLink } from '@/lib/site';

function Crown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M3 17h18M4 17l-1.2-8L8 13l4-7 4 7 5.2-4L20 17" />
    </svg>
  );
}

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

/**
 * One plan as a horizontal row — price block left, feature checklist in the
 * middle, stacked Buy + Trial pair on the right. Deliberately not the
 * 4-column card grid the sibling sites use.
 */
function PlanRow({ tier, name, price, perMonth, baseMonthly, features, badge, buyHref }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string; buyHref: string;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  return (
    <article className={`card relative flex flex-col gap-5 p-6 md:flex-row md:items-center ${badge === 'MOST POPULAR' ? 'border-teal-600/60' : ''}`}>
      {badge === 'MOST POPULAR' ? (
        <span className="absolute -top-3 left-6 flex items-center gap-1 rounded-full bg-teal-700 px-3 py-1 text-xs font-bold text-white">
          <Crown />MOST POPULAR
        </span>
      ) : badge ? (
        <span className="absolute right-4 top-4 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-brand-dark">{badge}</span>
      ) : null}
      <div className="w-full shrink-0 md:w-56">
        <h3 className="font-display text-xl font-bold uppercase tracking-wide text-slate-900">{name}</h3>
        {perMonth && <p className="mt-1 text-xs text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
        <p className="mt-2 flex items-start text-slate-900">
          <span className="mt-2 text-lg font-bold">$</span>
          <span className="font-display text-5xl font-bold leading-none">{whole}</span>
          <span className="mt-2 text-lg font-bold">.{cents}</span>
        </p>
        <p className="mt-1 text-xs text-slate-500">{tier} plan — one-off payment</p>
      </div>
      <ul className="grid flex-1 gap-x-6 gap-y-1.5 text-sm text-slate-600 sm:grid-cols-2">
        {features.map((f) => <li key={f}>✓ {f}</li>)}
      </ul>
      <div className="w-full shrink-0 md:w-60">
        <CtaPair align="left" buyHref={buyHref} buyLabel={`BUY ${name.toUpperCase()}`} trialLabel="START FREE TRIAL" />
        <p className="mt-2 text-center text-xs text-slate-500 md:text-left">Trial: 24h free, no card needed. Buy: one click to WhatsApp.</p>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // prices; the inactive tier is CSS-hidden + aria-hidden (same fix as 4kmediatv.com).
  const tierRows = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="space-y-5">
        {plans.map((p) => (
          <PlanRow key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} buyHref={buyLink(tier, p)} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border border-slate-300 bg-slate-100 p-1">
          <button onClick={() => setPremium(false)} className={`rounded-full px-5 py-2 text-sm font-bold ${!premium ? 'bg-teal-700 text-white' : 'text-slate-600'}`} aria-pressed={!premium}>BASIC</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold ${premium ? 'bg-teal-700 text-white' : 'text-slate-600'}`} aria-pressed={premium}><Crown />PREMIUM</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierRows(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierRows(false)}
      </div>
    </section>
  );
}
