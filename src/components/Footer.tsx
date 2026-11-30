import Image from 'next/image';
import Link from 'next/link';
import CtaPair from '@/components/CtaPair';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      {/* Footer CTA panel — Buy on top, Trial directly underneath. */}
      <div className="mx-auto max-w-7xl px-4 pt-12">
        <div className="rounded-2xl border border-teal-500/30 bg-slate-800/70 p-8 text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-teal-300">TRY BEFORE YOU PAY</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">Try it free for 24 hours — or buy now</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
            Test every channel, every sport and every movie on your own TV first. No card details needed for the trial — pay only when you are 100% convinced.
          </p>
          <CtaPair className="mt-6 max-w-sm" buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
          <p className="mt-4 text-xs text-slate-500">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ WhatsApp support &nbsp;•&nbsp; ✓ Cancel anytime</p>
        </div>
      </div>
      {/* Link row: brand blurb left, three link columns right — not the old 4-column grid. */}
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 lg:flex-row lg:justify-between">
        <div className="max-w-sm">
          <Image src="/logo-xtreme-guide.svg" alt="Xtreme IPTV Guide logo" width={210} height={48} className="h-10 w-auto" loading="lazy" />
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Step-by-step Xtreme IPTV setup and troubleshooting guides — Firestick, Smart TV, Android, iOS, Apple TV, Roku and Windows, with WhatsApp support.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Xtreme IPTV Guide is an independent setup guide. Not affiliated with Xtreme HD IPTV.
          </p>
        </div>
        <div className="grid flex-1 gap-8 sm:grid-cols-3 lg:max-w-2xl">
          <nav aria-label="Explore">
            <h2 className="text-sm font-bold text-white">Explore</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-white">About Xtreme IPTV Guide</Link></li>
              <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
              <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
              <li><Link href="/blog" className="hover:text-white">Setup guides</Link></li>
              <li><Link href="/4kmedia-tv" className="hover:text-white">4K Media TV</Link></li>
            </ul>
          </nav>
          <nav aria-label="Support">
            <h2 className="text-sm font-bold text-white">Support</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              <li><a href={TRIAL_LINK} className="hover:text-white">24h free trial</a></li>
              <li><Link href="/install" className="hover:text-white">Installation guide</Link></li>
              <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
              <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className="text-sm font-bold text-white">Contact us</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><a href={waLink('Hello Xtreme IPTV Guide, I need help.')} className="hover:text-white">WhatsApp</a></li>
              <li>{WHATSAPP_DISPLAY}</li>
              <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © 2026 Xtreme IPTV Guide. All rights reserved. Not affiliated with Xtreme HD IPTV.
      </div>
    </footer>
  );
}
