'use client';

import { useState } from 'react';
import CtaPair from '@/components/CtaPair';
import { waLink } from '@/lib/site';

const RESELLER = {
  Basic: [
    { credits: 12, months: '12 months', price: 20 },
    { credits: 120, months: '120 months', price: 200 },
    { credits: 240, months: '240 months', price: 400 },
  ],
  Premium: [
    { credits: 12, months: '12 months', price: 40 },
    { credits: 120, months: '120 months', price: 400 },
    { credits: 240, months: '240 months', price: 800 },
  ],
};

const PREMIUM_FEATURES = [
  'Full HD / 4K quality',
  '57,000+ channels',
  '185,000+ movies & 49,000+ series',
  'All sports & PPV',
  'Priority anti-freeze servers',
  'White-label system for sub-resellers',
  'Priority WhatsApp support',
];

export default function ResellerSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // credit prices; the inactive tier is CSS-hidden + aria-hidden.
  const packsList = (isPremium: boolean) => {
    const tier = isPremium ? 'Premium' : 'Basic';
    const packs = isPremium ? RESELLER.Premium : RESELLER.Basic;
    return (
      <div className="space-y-5">
        {packs.map((p) => (
          <article key={`${tier}-${p.credits}`} className="card flex flex-col gap-5 p-6 md:flex-row md:items-center">
            <div className="w-full shrink-0 md:w-56">
              <p className="font-display text-4xl font-bold text-slate-900">{p.credits} credits</p>
              <p className="mt-1 text-slate-600">= {p.months}</p>
              <p className="mt-2 font-display text-3xl font-bold grad-text">${p.price}</p>
            </div>
            <p className="flex-1 text-sm leading-relaxed text-slate-600">
              {tier} panel — 1 credit = 1 month = 1 device. Create lines for your customers in seconds and keep the margin.
            </p>
            <div className="w-full shrink-0 md:w-60">
              {/* Buy action for credits: the order message names the pack (it is
                  a buy message, not the trial message). Trial sits underneath. */}
              <CtaPair
                align="left"
                buyHref={waLink(`Hello Xtreme IPTV Guide, I want to order ${p.credits} ${tier} reseller credits ($${p.price}).`)}
                buyLabel={`ORDER ${p.credits} CREDITS`}
                trialLabel="START FREE TRIAL"
              />
            </div>
          </article>
        ))}
      </div>
    );
  };
  return (
    <>
      <div className="mb-8 flex items-center justify-center gap-3">
        <button onClick={() => setPremium(false)} className={`rounded-full px-5 py-2 text-sm font-bold ${!premium ? 'bg-teal-700 text-white' : 'border border-slate-300 text-slate-600'}`} aria-pressed={!premium}>BASIC</button>
        <button onClick={() => setPremium(true)} className={`rounded-full px-5 py-2 text-sm font-bold ${premium ? 'bg-teal-700 text-white' : 'border border-slate-300 text-slate-600'}`} aria-pressed={premium}>PREMIUM</button>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {packsList(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {packsList(false)}
      </div>
      <p className="mt-4 text-center text-sm text-slate-500">Minimum order: 120 credits on either panel. 1 credit = 1 month = 1 device.</p>
      {premium && (
        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="text-center font-display text-2xl font-bold text-slate-900">Premium panel features</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {PREMIUM_FEATURES.map((f) => <li key={f} className="border-b border-slate-100 py-2 text-sm text-slate-700">✓ {f}</li>)}
          </ul>
        </section>
      )}
    </>
  );
}
