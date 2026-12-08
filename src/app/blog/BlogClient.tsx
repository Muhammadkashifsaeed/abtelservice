'use client';

import Link from 'next/link';
import { useText } from '@/lib/site';
import { Divider } from '@/components/ui';

const posts = [
  {
    slug: 'the-roi-of-a-professional-website',
    image: '/uploads/The-ROI-of-a-Professional-Website.png',
    title: 'The ROI of a Professional Website',
    text: 'Why Your Business Can’t Afford to Settle',
    excerpt: 'In today’s digital landscape, a professional website is more than a brochure — it’s a revenue engine. Learn how design, performance, and trust directly impact your bottom line.',
    author: 'Abner Hill',
    authorImage: '/uploads/Abner Hill.png',
    date: 'April 4, 2025',
  },
  {
    slug: 'why-diy-website-builders-cost-you-more-in-the-long-run',
    image: '/uploads/Why-DIY-Website-Builders-Cost-You-More-in-the-Long-Run-768x512.png',
    title: 'Why DIY Website Builders Cost You More in the Long Run',
    text: 'For many small business owners, the appeal of DIY website builders is understandable — low upfront cost, drag-and-drop simplicity, and fast launch. But the hidden costs add up.',
    excerpt: 'For many small business owners, the appeal of DIY website builders is understandable — low upfront cost, drag-and-drop simplicity, and fast launch.',
    author: 'Abner Hill',
    authorImage: '/uploads/Abner Hill.png',
    date: 'February 7, 2025',
  },
  {
    slug: '5-things-every-small-business-website-needs-in-2025',
    image: '/uploads/Man-Working-At-Laptop-768x768.png',
    title: '5 Things Every Small Business Website Needs in 2025',
    text: 'The digital landscape is evolving faster than ever, and for small businesses, keeping up can feel overwhelming.',
    excerpt: 'The digital landscape is evolving faster than ever, and for small businesses, keeping up can feel overwhelming.',
    author: 'Abner Hill',
    authorImage: '/uploads/Abner Hill.png',
    date: 'January 3, 2025',
  },
];

export default function BlogClient() {
  const t = useText();

  return (
    <main>
      <section className="page-hero dark" data-theme="dark">
        <div className="divider" style={{ '--at': '72%' }} aria-hidden="true">
          <i></i>
          <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
            <path d="M0 13.5 13.5 0" fill="none" stroke="currentColor" />
          </svg>
          <i></i>
        </div>
        <h1>{t('nav.blog')}</h1>
        <div className="page-hero-side">
          <p className="lead">Check Out Our Latest Blog Posts</p>
        </div>
      </section>

      <section className="band" data-theme="light">
        <div className="band-head">
          <h2>Latest Articles</h2>
        </div>
        <div className="card-grid">
          {posts.map((post) => (
              <article key={post.slug} className="blog-card">
                <Link href={`/blog/${post.slug}`} className="blog-link">
                  <span className="blog-cover">
                    <img src={post.image} alt={post.title} loading="lazy" />
                  </span>
                  <div className="blog-text">
                    <h3>{post.title}</h3>
                    <p className="blog-excerpt">{post.excerpt}</p>
                    <div className="blog-meta">
                      <div className="blog-author">
                        <img src={post.authorImage} alt={post.author} className="blog-author-img" loading="lazy" />
                        <span className="blog-author-name">{post.author}</span>
                        <span className="blog-date">{post.date}</span>
                      </div>
                    </div>
                    <span className="read-more">Read more <span className="arrow inline">→</span></span>
                  </div>
                </Link>
              </article>
          ))}
        </div>
      </section>

      <section className="band band-split" data-theme="light">
        <div className="band-head">
          <h2>Explore More</h2>
        </div>
        <div className="link-list">
          <a className="arrow-link" href="/insight">
            <span className="arrow-link-row">Insight Articles<svg className="arrow arrow-right" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" /></svg></span>
          </a>
          <a className="arrow-link" href="/news">
            <span className="arrow-link-row">Industry News<svg className="arrow arrow-right" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" /></svg></span>
          </a>
          <a className="arrow-link" href="/services">
            <span className="arrow-link-row">Our Services<svg className="arrow arrow-right" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" /></svg></span>
          </a>
        </div>
      </section>
    </main>
  );
}