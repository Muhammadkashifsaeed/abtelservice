'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { CSSProperties } from 'react';

type BlogPostView = {
  title: string;
  text: string;
  authorImage: string;
  author: string;
  date: string;
  body: string;
  image: string;
};

export default function BlogPostClient({ post }: { post: BlogPostView }) {
  const pathname = usePathname();

  return (
    <main>
      <section className="page-hero dark blog-post-hero" data-theme="dark">
        <div className="divider" style={{ '--at': '72%' } as CSSProperties & { '--at': string }} aria-hidden="true">
          <i></i>
          <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
            <path d="M0 13.5 13.5 0" fill="none" stroke="currentColor" />
          </svg>
          <i></i>
        </div>
        <div className="page-hero-side">
          <span className="badge">Blog</span>
          <h1>{post.title}</h1>
          <p className="lead">{post.text}</p>
          <div className="post-meta">
            <span className="author">
              <img src={post.authorImage} alt={post.author} className="author-img" loading="lazy" />
              <span className="author-name">{post.author}</span>
            </span>
            <span className="post-date">{post.date}</span>
            <span className="post-comments">No Comments</span>
          </div>
        </div>
      </section>

      <section className="band band-split" data-theme="light">
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.body }} />
        <div className="cover notch">
          <img src={post.image} alt={post.title} loading="lazy" />
        </div>
      </section>

      <section className="band" data-theme="light">
        <div className="band-head">
          <h2>More from the blog</h2>
        </div>
      </section>

      <Link href="/blog">
        <button className="button" style={{ margin: '48px var(--gutter) 0' }}>
          Back to Blog
          <span className="arrow arrow-right" style={{ marginLeft: 8 }} />
        </button>
      </Link>
    </main>
  );
}
