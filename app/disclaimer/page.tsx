import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'Disclaimer for Xtreme IPTV Guide: an independent setup guide, not affiliated with Xtreme HD IPTV. Guides are provided for information only.',
  alternates: { canonical: 'https://xtreme-iptv-guide.com/disclaimer', languages: { en: 'https://xtreme-iptv-guide.com/disclaimer' } },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Disclaimer', '/disclaimer')} />
      <h1 className="text-4xl font-bold text-slate-900">Disclaimer</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Xtreme IPTV Guide is an independent website that publishes step-by-step setup and troubleshooting guides for Xtreme IPTV. We are <strong className="text-slate-900">not affiliated with Xtreme HD IPTV</strong>, and we do not represent, endorse, or speak for that service or any other IPTV provider mentioned in our guides.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Guides are for information only</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Our guides describe the setup steps that worked on the devices we tested, with the app versions available at the time of writing. Menus, app names, and login screens change over time, so a step on your device may look slightly different from the one in a guide. Follow the guides at your own discretion, and contact our support on WhatsApp if a step does not match what you see.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">No guarantee of results</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        We cannot guarantee that any particular channel, feature, or stream will be available at a given time, or that a fix in a troubleshooting guide will resolve every fault. Channel availability, stream quality, and app behavior depend on the service provider, your internet connection, and your device. The free 24-hour trial exists so you can test the service on your own setup before paying anything.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Third-party apps and trademarks</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Player apps named in our guides — including TiviMate, IPTV Smarters Pro, IBO Player, and VLC — belong to their respective owners. Trademarks such as Firestick, Fire TV, Roku, Samsung, LG, Apple TV, Android TV, and Windows belong to their respective owners. Naming an app or a device in a guide does not imply any affiliation or endorsement.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">External links</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        This site links to WhatsApp for support and trial activation. We are not responsible for the content or privacy practices of external websites and services.
      </p>
      <p className="mt-6 text-sm text-slate-500">
        Questions about this disclaimer? See our <Link href="/contact" className="font-bold text-brand-dark">contact page</Link> or read the <Link href="/terms" className="font-bold text-brand-dark">terms of service</Link>.
      </p>
    </article>
  );
}
