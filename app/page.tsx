import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter from '@/components/Effects';
import CtaPair from '@/components/CtaPair';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import { StartGuide } from '@/components/Sections';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Xtreme IPTV Guide | Setup, Install & Fix',
  },
  description:
    'Step-by-step Xtreme IPTV setup guides: install on Firestick, Smart TV, Android TV, Apple TV and Roku, fix login and buffering, tune 4K settings. Free 24h trial.',
  alternates: { canonical: 'https://xtreme-iptv-guide.com/', languages: { en: 'https://xtreme-iptv-guide.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Xtreme IPTV Guide — Premium subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://xtreme-iptv-guide.com/hero-xtreme-guide.jpg',
  brand: { '@type': 'Brand', name: 'Xtreme IPTV Guide' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Xtreme IPTV Guide',
  url: 'https://xtreme-iptv-guide.com/',
  logo: 'https://xtreme-iptv-guide.com/logo-xtreme-guide.svg',
  description: 'Independent step-by-step Xtreme IPTV setup and troubleshooting guides for the USA, with a free 24-hour trial and WhatsApp support.',
  email: 'info@xtreme-iptv-guide.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@xtreme-iptv-guide.com',
    availableLanguage: ['English'],
  },
};

/** Compass mark — the site's identity, drawn large and quiet behind the hero copy. */
function CompassMotif() {
  return (
    <svg viewBox="0 0 200 200" className="mx-auto h-28 w-28 opacity-90" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="none" stroke="#2dd4bf" strokeWidth="3" />
      <circle cx="100" cy="100" r="72" fill="none" stroke="#334155" strokeWidth="1.5" />
      <g stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round">
        <line x1="100" y1="12" x2="100" y2="26" />
        <line x1="100" y1="174" x2="100" y2="188" />
        <line x1="12" y1="100" x2="26" y2="100" />
        <line x1="174" y1="100" x2="188" y2="100" />
      </g>
      <polygon points="100,34 114,100 100,100" fill="#ffa51f" />
      <polygon points="100,34 86,100 100,100" fill="#e07b00" />
      <polygon points="100,166 114,100 100,100" fill="#cbd5e1" />
      <polygon points="100,166 86,100 100,100" fill="#94a3b8" />
      <circle cx="100" cy="100" r="10" fill="#2dd4bf" stroke="#0f172a" strokeWidth="3" />
    </svg>
  );
}

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — centred field-guide hero on dark slate: compass, headline, stacked
          Buy + Trial, then a framed hero image. No split panel, no full-bleed photo. */}
      <section className="relative overflow-hidden bg-slate-900">
        <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-16 text-center sm:pt-20">
          <CompassMotif />
          <p className="mt-6 inline-block rounded-full border border-teal-500/50 px-4 py-1 text-xs font-bold tracking-[0.25em] text-teal-300">STEP-BY-STEP XTREME IPTV GUIDES</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] text-white sm:text-6xl">
            America&apos;s premium <span className="grad-text">IPTV service</span>
            <span className="mt-2 block text-[0.55em] leading-[1.3] text-white/85">— Xtreme IPTV Guide in 4K &amp; 8K</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            Every Xtreme IPTV setup, explained one step at a time: install on Firestick, Smart TV, Android TV, Apple TV and Roku, log in without errors, fix buffering and EPG problems, and tune 4K picture settings. Follow a guide and get watching in about 15 minutes. Not sure yet? Do not pay anything first — try it free for 24 hours, no card, no risk, no pressure. See the channels and the quality with your own eyes, and pay only when you are 100% convinced.
          </p>
          <div className="mx-auto mt-8 max-w-sm">
            <CtaPair size="lg" buyLabel="BUY NOW" trialLabel="START 24H FREE TRIAL — NO CARD NEEDED" />
          </div>
          <p className="mt-4 text-sm text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ No risk, no pressure &nbsp;•&nbsp; ✓ WhatsApp support &nbsp;•&nbsp; ✓ Cancel anytime</p>
          <p className="mt-3 text-sm text-slate-400">Prefer to compare first? <Link href="/plans" className="font-bold text-teal-300">See plans &amp; prices →</Link></p>
        </div>
        <div className="relative mx-auto max-w-5xl px-4 pb-14">
          <div className="overflow-hidden rounded-3xl border border-teal-500/30">
            <Image
              src="/hero-xtreme-guide.jpg"
              alt="Xtreme IPTV setup guides — install and watch in 4K at home"
              width={1600}
              height={900}
              className="w-full object-cover"
              priority
            />
          </div>
          {/* Most-read guides as a numbered index strip under the image. */}
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/blog/xtreme-iptv-setup-guide', t: 'Xtreme IPTV setup guide', d: 'The full setup, start to finish, in about 15 minutes.' },
              { href: '/blog/how-to-install-xtreme-iptv-on-firestick', t: 'Install on Firestick', d: 'Downloader, player app, login — every step with screenshots in words.' },
              { href: '/blog/xtreme-iptv-login-guide', t: 'Login guide', d: 'Fix wrong-password and invalid-login errors the first time.' },
              { href: '/blog/xtreme-iptv-not-working-fix', t: 'Not working? Fix it', d: 'Buffering, black screen, no EPG — the checks that solve most faults.' },
            ].map((g, i) => (
              <li key={g.href} className="rounded-2xl border border-slate-700 bg-slate-800/70 p-4">
                <p className="font-display text-2xl font-bold grad-text">{String(i + 1).padStart(2, '0')}</p>
                <Link href={g.href} className="mt-1 block text-sm font-bold text-white hover:text-teal-300">{g.t}</Link>
                <span className="mt-1 block text-sm text-slate-400">{g.d}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-center text-xs text-slate-400">20 step-by-step guides — one for every device and every common problem. <Link href="/blog" className="font-bold text-teal-300">See all 20 guides →</Link></p>
        </div>
      </section>

      {/* STATS — a plain teal strip with dividers, not four cards. */}
      <section className="border-b border-teal-100 bg-teal-50 py-8 text-slate-900" aria-label="Service statistics">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 lg:grid-cols-4">
          <Counter value={57000} suffix="+" label="Live channels" />
          <Counter value={185000} suffix="+" label="Movies &amp; series" />
          <Counter value={49000} suffix="+" label="Series in the library" />
          <Counter value={24} suffix="h" label="Free trial, no card needed" />
        </div>
      </section>

      {/* GET STARTED — steps come before pricing on this site. */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <StartGuide />
        <div className="mx-auto mt-2 max-w-sm">
          <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" />
        </div>
      </section>

      {/* PRICING — horizontal plan rows. */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-teal-700">OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold text-slate-900">Choose <span className="grad-text">your plan</span></h2>
        <p className="mt-2 text-center text-slate-500">Pick a plan — every Buy button opens WhatsApp with your plan and price already written in.</p>
        <div className="mt-10"><PricingSection /></div>
      </section>

      {/* LATEST GUIDES — numbered list, not a 3-column card grid. */}
      <section className="mx-auto max-w-5xl px-4 py-14">
        <p className="text-sm font-bold tracking-[0.25em] text-teal-700">XTREME IPTV SETUP GUIDES</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">Latest setup guides</h2>
        <p className="mt-2 text-slate-500">{ARTICLES.length} step-by-step guides — setup, login, EPG, multi-room, recording, VPN and 4K settings.</p>
        <ol className="mt-8 space-y-4">
          {featured.map((a, i) => (
            <li key={a.slug} className="flex gap-4 sm:gap-5">
              <span className="hidden font-display text-3xl font-bold grad-text sm:block">{String(i + 1).padStart(2, '0')}</span>
              <div className="min-w-0 flex-1"><ArticleCard article={a} /></div>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-center"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>

      {/* TRUST — TRY BEFORE YOU PAY: sticky heading left, numbered rows right. */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm font-bold tracking-[0.25em] text-teal-700">TRY BEFORE YOU PAY</p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-snug text-slate-900">Try it free. Pay nothing. Test free for 24 hours and get 100% convinced — only then subscribe.</h2>
            <p className="mt-3 text-slate-500">Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed.</p>
            <div className="mt-6 max-w-sm">
              <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" />
            </div>
          </div>
          <ol>
            {[
              ['No card details needed', 'Start the free trial with no payment information.'],
              ['Free 24-hour trial', 'Try every channel, movie and game for 24 hours before you pay anything.'],
              ['57,000+ channels', 'Live channels, movies and series in 4K and 8K — test them all on the free trial.'],
              ['Cancel anytime', 'No lock-in. Your plan ends when you say so.'],
            ].map(([t, d], i) => (
              <li key={t} className="guide-row flex gap-5 py-5">
                <span className="font-display text-3xl font-bold grad-text">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{t}</h3>
                  <p className="mt-1 text-sm text-slate-500">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY US — alternating rows, not three cards. */}
      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-center font-display text-3xl font-bold text-slate-900">Why Xtreme IPTV Guide</h2>
        <ol className="mt-8">
          {[
            ['Written for real devices', 'Every guide is written for one device and one job — Firestick, Samsung TV, Apple TV, Roku — with the exact menus and buttons you will see on screen.'],
            ['Fixes, not just installs', 'Login errors, buffering, black screens, missing EPG, sound out of sync: each common fault gets its own fix, in the order that solves it fastest.'],
            ['WhatsApp help', 'Stuck on a step? Message us on WhatsApp in English — including free remote installation if you would rather we do it.'],
          ].map(([t, d], i) => (
            <li key={t} className={`guide-row flex gap-5 py-6 ${i % 2 === 1 ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
              <span className="font-display text-4xl font-bold grad-text">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-lg font-bold text-slate-900">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CHANNELS — static two-column chip cloud, not a marquee. */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-label="Channels">
        <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div>
            <p className="text-sm font-bold tracking-[0.25em] text-teal-700">CHANNELS USA VIEWERS ASK FOR FIRST</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">Every network, sport and premium channel in one subscription</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CHANNELS.map((c) => (
              <span key={c} className="whitespace-nowrap rounded-full border border-teal-600/30 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className="text-center font-display text-3xl font-bold text-slate-900">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f, i) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900"><span className="mr-2 font-display font-bold grad-text">{String(i + 1).padStart(2, '0')}</span>{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-sm">
          <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" />
        </div>
      </section>
    </>
  );
}
