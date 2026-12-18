import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getPageSocialMetadata } from '@/lib/seo';
import { Divider } from '@/components/ui';

const legacyArticles = [
  { slug: 'the-roi-of-a-professional-website', title: 'The ROI of a Professional Website', summary: 'A historical article about website investment, performance and business outcomes.', date: 'April 4, 2025', category: 'Web development' },
  { slug: 'why-diy-website-builders-cost-you-more-in-the-long-run', title: 'Why DIY Website Builders Cost You More in the Long Run', summary: 'A historical comparison of DIY website builders and professionally developed sites.', date: 'February 7, 2025', category: 'Web development' },
  { slug: '5-things-every-small-business-website-needs-in-2025', title: '5 Things Every Small Business Website Needs in 2025', summary: 'An archived small-business website checklist from the previous editorial focus.', date: 'January 3, 2025', category: 'Small business websites' },
];

export const metadata: Metadata = {
  ...getPageSocialMetadata({
    title: 'Legacy Article Archive | ACS Insights',
    description: 'Earlier web development articles retained at their original URLs in a separate ACS archive.',
    pathname: '/blog/archive',
    image: '/og/blog.jpg',
    keywords: ['ACS article archive', 'data center infrastructure insights', 'DevOps resources'],
  }),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function LegacyBlogArchive() {
  return (
    <main className="insights-archive-page">
      <section className="insights-hero dark" data-theme="dark" aria-labelledby="legacy-archive-title">
        <div className="insights-hero-copy">
          <Link className="insights-back-link" href="/blog"><ArrowLeft size={16} aria-hidden="true" /> Back to Insights</Link>
          <span className="insights-eyebrow">ACS / LEGACY ARCHIVE</span>
          <h1 id="legacy-archive-title">Earlier Web and Digital Articles</h1>
          <p>These articles remain available at their existing URLs and are separated from the current infrastructure technical library.</p>
        </div>
        <Divider at="72%" />
      </section>
      <section className="insights-legacy-list" data-theme="light" aria-label="Archived articles">
        {legacyArticles.map((article) => <article key={article.slug}>
          <div><span className="insights-category">{article.category}</span><span className="insights-legacy-date">{article.date}</span></div>
          <div><h2><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2><p>{article.summary}</p></div>
          <Link className="insights-text-link" href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}>Read archived article <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </article>)}
      </section>
    </main>
  );
}
