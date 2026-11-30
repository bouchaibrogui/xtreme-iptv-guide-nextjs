import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import { EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of service for Xtreme IPTV Guide: how to use our setup guides, trials, subscriptions and reseller program, and the refund rules.',
  alternates: { canonical: 'https://xtreme-iptv-guide.com/terms', languages: { en: 'https://xtreme-iptv-guide.com/terms' } },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Terms of Service', '/terms')} />
      <h1 className="text-4xl font-bold text-slate-900">Terms of Service</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        By using Xtreme IPTV Guide, you agree to these terms. If you do not agree, please do not use the site.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Our guides</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The guides on this site are free to read and follow for your own personal setup. You may share a link to a guide, but do not copy our guides onto another website without permission. Guides are provided as described in our <Link href="/disclaimer" className="font-bold text-brand-dark">disclaimer</Link> — steps change as apps and devices are updated, and we cannot guarantee a particular result on every device.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Free trial</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The free 24-hour trial is for testing the service on your own devices. One trial per household. We may refuse a further trial where a trial was already used. No card details are needed for the trial, and the trial does not convert into a paid plan automatically.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Subscriptions</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Subscriptions are activated after payment, with the plan and device count you chose. Basic and Premium plans are described on the <Link href="/plans" className="font-bold text-brand-dark">plans page</Link>. A plan covers the number of devices stated at purchase; sharing one login across more devices than the plan allows may lead to the line being paused. Refunds follow our <Link href="/refund-policy" className="font-bold text-brand-dark">refund policy</Link> where the service does not work and support cannot fix it.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Reseller program</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Resellers buy credits through the <Link href="/reseller" className="font-bold text-brand-dark">reseller program</Link> and sell subscriptions to their own customers. Resellers are responsible for supporting their own customers. Credits already used are replaced, not refunded.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Fair use</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Do not use the service to abuse, resell, or redistribute streams in ways that break the law in your country. We may suspend a line that is shared beyond its plan, used for commercial redistribution, or linked to fraud.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Contact</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Questions about these terms? Email {EMAIL} or message us on WhatsApp.
      </p>
      <p className="mt-6 text-sm text-slate-500">Last updated: November 2026.</p>
    </article>
  );
}
