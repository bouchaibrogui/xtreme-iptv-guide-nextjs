import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import CtaPair from '@/components/CtaPair';
import { waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description:
    'Refund policy: a refund if the service does not work and support cannot fix it. Ask on WhatsApp — support answers 24/7.',
  alternates: { canonical: 'https://xtreme-iptv-guide.com/refund-policy', languages: { en: 'https://xtreme-iptv-guide.com/refund-policy' } },
};

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Refund Policy', '/refund-policy')} />
      <h1 className="text-4xl font-bold text-slate-900">Refund Policy</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        We want you to be happy with Xtreme IPTV Guide. That is why every subscription starts with a free 24-hour trial — so you can test the service on your own TV and your own internet before you pay anything.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">When you can get a refund</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        If the service does not work and our support team cannot fix it, you can ask for a refund. Message us on WhatsApp with your order details and a description of the problem — the sooner you tell us, the easier it is to check. Refunds return to the original payment method.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">When a refund does not apply</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
        <li>Problems caused by apps that are not ours — for example TiviMate or IBO Player issues on the app side.</li>
        <li>Problems caused by your own internet connection or device.</li>
        <li>Reseller credits already used. Used credits are replaced, not refunded.</li>
      </ul>
      <h2 className="mt-8 text-2xl text-slate-900">How to request a refund</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Send us a message on WhatsApp at +212 604 034 330 with your order details and a description of the problem. Our support team tries to fix it first — most problems are solved in a few minutes. If it cannot be fixed, we process your refund as described above.
      </p>
      <a href={waLink('Hello Xtreme IPTV Guide, I want to ask about a refund.')} className="grad-btn mt-8 inline-block rounded-xl px-6 py-3 font-bold">MESSAGE SUPPORT ON WHATSAPP</a>
      <p className="mt-8 text-sm text-slate-500">Still unsure? Try free first — or buy when you are convinced. No card details needed for the trial.</p>
      <div className="mt-4 max-w-xs">
        <CtaPair align="left" size="sm" buyLabel="BUY NOW" trialLabel="START A FREE 24-HOUR TRIAL" />
      </div>
    </article>
  );
}
