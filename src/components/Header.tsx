'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import CtaPair from '@/components/CtaPair';
import { TRIAL_LINK } from '@/lib/site';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'GUIDES' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
      {/* Sticky banner — trial-only by design (it is a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Xtreme IPTV Guide home">
          <Image src="/logo-xtreme-guide.svg" alt="Xtreme IPTV Guide logo" width={210} height={48} className="h-10 w-auto" priority />
        </Link>
        {/* Nav as a single dark pill — not the plain text row the sibling sites use. */}
        <nav className="hidden items-center gap-1 rounded-full bg-slate-800 p-1.5 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-4 py-2 text-sm font-semibold tracking-wide ${pathname === n.href ? 'bg-teal-600 text-white' : 'text-slate-300 hover:bg-slate-700 hover:text-white'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        {/* Compact stacked CTA pair: Buy on top, Trial directly underneath. */}
        <div className="hidden w-40 shrink-0 sm:block">
          <CtaPair size="sm" buyLabel="BUY NOW" trialLabel="FREE TRIAL" />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border border-slate-600 px-3 py-2 text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-800 px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="grid grid-cols-2 gap-2">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-200">
                {n.label}
              </Link>
            ))}
            <Link href="/installation-help" onClick={() => setOpen(false)} className="col-span-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-200">
              INSTALLATION HELP
            </Link>
          </div>
          <div className="mt-4">
            <CtaPair size="md" buyLabel="BUY NOW" trialLabel="FREE TRIAL" />
          </div>
        </nav>
      )}
    </header>
  );
}
