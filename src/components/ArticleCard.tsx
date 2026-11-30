import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';

/** Horizontal guide row — thumbnail left, text right — not the old image-top card. */
export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card flex gap-4 overflow-hidden p-4 transition hover:border-brand/50 sm:gap-5">
      <Link href={`/blog/${article.slug}`} className="block w-32 shrink-0 sm:w-44" aria-label={article.title}>
        <Image src={article.image} alt={article.title} width={960} height={540} loading="lazy" className="h-full min-h-24 w-full rounded-xl object-cover" />
      </Link>
      <div className="min-w-0 py-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-dark">{article.keyword || 'IPTV'}</p>
        <h3 className="mt-1 text-base leading-snug text-slate-900">
          <Link href={`/blog/${article.slug}`} className="hover:text-brand-dark">{article.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-3 inline-block text-sm font-bold text-brand-dark">
          Read the guide →
        </Link>
      </div>
    </article>
  );
}
