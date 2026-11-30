'use client';

import { useState } from 'react';
import CtaPair from '@/components/CtaPair';
import { DEVICES, waLink } from '@/lib/site';

export default function InstallGuide() {
  const [selected, setSelected] = useState(DEVICES[0]);
  return (
    <>
      {/* Device picker as a left sidebar list — not the pill row the siblings use. */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[280px_1fr]">
        <div role="tablist" aria-label="Choose your device" className="flex flex-col gap-2">
          {DEVICES.map((d) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={selected.id === d.id}
              onClick={() => setSelected(d)}
              className={`rounded-xl px-4 py-3 text-left text-sm font-semibold ${selected.id === d.id ? 'bg-teal-700 text-white' : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-600'}`}
            >
              {d.name}
            </button>
          ))}
        </div>

        <section className="card p-6 sm:p-8" aria-label="Step-by-step guide">
          <p className="text-xs font-bold tracking-widest text-brand-dark">RECOMMENDED APP: {selected.app.toUpperCase()}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">{selected.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{selected.note}</p>
          <ol className="mt-6 space-y-3">
            {selected.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-700 font-display font-bold text-white">{i + 1}</span>
                <span className="pt-1 text-sm leading-relaxed text-slate-700">{s}</span>
              </li>
            ))}
          </ol>
          {/* Free-install help is a support action, not a Buy/Trial CTA group. */}
          <a href={waLink(`Hello Xtreme IPTV Guide, I need free help installing IPTV on my ${selected.name}.`)} className="mt-6 block rounded-xl bg-slate-900 px-4 py-3 text-center font-bold text-white hover:bg-slate-800">
            GET FREE HELP ON WHATSAPP
          </a>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-center font-display text-3xl font-bold text-slate-900">Installation — easier than ever</h2>
        <ol className="mx-auto mt-8 max-w-3xl">
          {[
            { n: '1', t: 'Free remote installation', d: 'Send your MAC address or device IP — we set everything up for you.' },
            { n: '2', t: 'Works on all devices', d: 'Firestick, Smart TV, Android, iOS, MAG, Enigma2, Windows, Mac, Roku — all supported.' },
            { n: '3', t: 'WhatsApp support', d: 'Stuck on a step? Send us a message on WhatsApp and we will help you get set up.' },
          ].map((s) => (
            <li key={s.n} className="guide-row flex gap-5 py-5">
              <span className="font-display text-4xl font-bold grad-text">{s.n}</span>
              <div>
                <h3 className="text-lg font-bold text-slate-900">{s.t}</h3>
                <p className="mt-1 text-sm text-slate-600">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-8 max-w-sm">
          <CtaPair size="lg" buyLabel="BUY NOW" trialLabel="START 24H FREE TRIAL — NO CARD NEEDED" />
        </div>
      </section>
    </>
  );
}
