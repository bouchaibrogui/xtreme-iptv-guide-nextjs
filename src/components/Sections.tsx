import Link from 'next/link';
import CtaPair from '@/components/CtaPair';

export function FreeTrialCta({ title = 'Start your free 24-hour trial' }: { title?: string }) {
  return (
    <div className="my-8 rounded-2xl bg-slate-900 p-6 sm:p-8">
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-bold tracking-[0.25em] text-teal-300">TRY BEFORE YOU PAY</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white">{title}</h2>
          <p className="mt-2 text-slate-300">No card needed, no risk, no pressure. Test every channel, every sport and every movie on your own TV first — see it with your own eyes, then decide.</p>
          <p className="mt-3 text-sm text-slate-400">
            Or see <Link href="/plans" className="font-bold text-teal-300">all plans &amp; prices</Link> first.
          </p>
        </div>
        <div className="w-full shrink-0 md:w-72">
          <CtaPair align="left" />
        </div>
      </div>
    </div>
  );
}

export function PricingTableMini() {
  return (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[#f0fdfa] text-left text-brand-dark">
            <th className="border border-slate-200 p-3">Plan</th>
            <th className="border border-slate-200 p-3">Channels</th>
            <th className="border border-slate-200 p-3">VOD</th>
            <th className="border border-slate-200 p-3">Quality</th>
            <th className="border border-slate-200 p-3">Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Basic — 12 months</td>
            <td className="border border-slate-200 p-3">10,000+</td>
            <td className="border border-slate-200 p-3">80,000</td>
            <td className="border border-slate-200 p-3">HD / FHD</td>
            <td className="border border-slate-200 p-3">$59.99</td>
          </tr>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Premium — 12 months</td>
            <td className="border border-slate-200 p-3">57,000+</td>
            <td className="border border-slate-200 p-3">185,000</td>
            <td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td>
            <td className="border border-slate-200 p-3">$99.99</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-sm text-slate-500">
        Basic from $14.99/month, Premium from $19.99/month. Premium multi-device: 2 devices $159.99, 3 devices $224.99, 4 devices $269.99 per year.
      </p>
    </div>
  );
}

export function StartGuide() {
  const steps = [
    { n: '1', t: 'Start your free trial', d: 'Message us on WhatsApp to start — no card details needed.' },
    { n: '2', t: 'Install your player app', d: 'Firestick: IBO Pro Player via Downloader (ask on WhatsApp for the current code). Smart TV, Android, iOS and more — see the install page.' },
    { n: '3', t: 'Watch everything', d: 'Log in with the details we send you and enjoy 57,000+ channels and 185,000+ movies and series.' },
  ];
  return (
    <section aria-label="How to start" className="my-8">
      <h2 className="text-2xl font-bold text-slate-900">Get started in 3 steps</h2>
      <ol className="mt-6">
        {steps.map((s) => (
          <li key={s.n} className="guide-row flex gap-5 py-5">
            <span className="font-display text-4xl font-bold grad-text">{s.n}</span>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{s.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
