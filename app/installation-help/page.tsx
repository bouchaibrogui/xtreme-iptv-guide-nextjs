import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import CtaPair from '@/components/CtaPair';
import { DEVICES, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Installation Help — 13 Devices',
  description:
    'Free installation help for 13 devices: Firestick, Smart TV, Android, iPhone, Apple TV, Mac, Windows, MAG, Enigma2, Formuler, Shield and Roku.',
  alternates: { canonical: 'https://xtreme-iptv-guide.com/installation-help', languages: { en: 'https://xtreme-iptv-guide.com/installation-help' } },
};

export default function InstallationHelpPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Installation Help', '/installation-help')} />
      <h1 className="text-center text-4xl font-bold text-slate-900">Installation help</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Free remote installation on all 13 of these devices. Our team speaks English — pick your device and follow the guide, or send a message and we install it for you.
      </p>
      <div className="mx-auto mt-8 max-w-sm">
        <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
      </div>
      {/* Device rows — one row per device, not a 3-column card grid. */}
      <div className="mt-10 space-y-4">
        {DEVICES.map((d) => (
          <article key={d.id} className="card flex flex-col gap-4 p-6 md:flex-row md:items-center">
            <div className="flex-1">
              <h2 className="text-lg font-bold text-slate-900">{d.name}</h2>
              <p className="mt-1 text-sm text-slate-500">{d.note}</p>
              <p className="mt-2 text-sm"><span className="font-semibold text-brand-dark">App:</span> <span className="text-slate-600">{d.app}</span></p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link href="/install" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-900">VIEW GUIDE</Link>
              <a href={waLink(`Hello Xtreme IPTV Guide, please help me install IPTV on my ${d.name}.`)} className="rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800">FREE INSTALLATION</a>
            </div>
          </article>
        ))}
      </div>
      <div className="mx-auto mt-12 max-w-sm">
        <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
      </div>
    </div>
  );
}
