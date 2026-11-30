import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import { EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for Xtreme IPTV Guide: what information we collect when you contact us on WhatsApp or email, and how it is used.',
  alternates: { canonical: 'https://xtreme-iptv-guide.com/privacy-policy', languages: { en: 'https://xtreme-iptv-guide.com/privacy-policy' } },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Privacy Policy', '/privacy-policy')} />
      <h1 className="text-4xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Xtreme IPTV Guide collects as little information as possible. This page explains what we collect, why, and how you can ask us to delete it.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Information you send us</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        When you message us on WhatsApp or email us at {EMAIL}, we receive the details you choose to send — usually your name, your question, and sometimes a device model or a screenshot so we can help with a setup problem. We use that information only to answer you, activate a trial, or set up a subscription you asked for. We do not sell your information and we do not share it with advertisers.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Information collected automatically</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Like most websites, our hosting provider may log basic technical data when you visit — such as the pages you open, your browser type, and an IP address — to keep the site running and to spot abuse. We do not run advertising trackers and we do not build profiles of visitors.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Cookies</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        This site does not set advertising or tracking cookies. Any cookie your browser stores comes from the hosting platform itself, for security and load balancing.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">WhatsApp</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Trial activation and support happen over WhatsApp. Messages you send there are handled under WhatsApp&apos;s own privacy policy as well as this one. Do not send us passwords or payment card details over WhatsApp or email — we never ask for them.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your rights</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You can ask us at any time what information we hold about you, and ask us to correct or delete it. Email {EMAIL} or message us on WhatsApp and we will answer within a few days.
      </p>
      <p className="mt-6 text-sm text-slate-500">
        Last updated: November 2026. See also our <Link href="/terms" className="font-bold text-brand-dark">terms of service</Link> and <Link href="/disclaimer" className="font-bold text-brand-dark">disclaimer</Link>.
      </p>
    </article>
  );
}
