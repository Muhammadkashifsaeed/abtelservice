'use client';

import Link from 'next/link';
import type { CSSProperties, ElementType, ReactNode } from 'react';
import { Arrow } from './Arrow';

type ArrowLinkProps = { to?: string; href?: string; label?: string; children?: ReactNode; direction?: 'right' | 'left' | 'up' | 'down' };
type PostCardData = { slug: string; title: string; cover_image?: string; category?: string };

export function ArrowLink({ to, href, label, children, direction }: ArrowLinkProps) {
  const body = (
    <>
      {label && <span className="arrow-link-label">{label}</span>}
      <span className="arrow-link-row">{children}<Arrow direction={direction || (to ? 'right' : 'up')} /></span>
    </>
  );
  if (to) return <Link className="arrow-link" href={to}>{body}</Link>;
  const external = /^https?:/.test(href ?? '') ? { target: '_blank', rel: 'noreferrer' } : {};
  return <a className="arrow-link" href={href ?? '#'} {...external}>{body}</a>;
}

export function Divider({ at = '50%' }: { at?: string }) {
  return (
    <div className="divider" style={{ '--at': at } as CSSProperties & { '--at': string }} aria-hidden="true">
      <i />
      <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M0 13.5 13.5 0" fill="none" stroke="currentColor" /></svg>
      <i />
    </div>
  );
}

export function PageHero({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="page-hero dark" data-theme="dark">
      <Divider at="72%" />
      <h1>{title}</h1>
      <div className="page-hero-side">
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function PostCover({ post }: { post: PostCardData }) {
  return (
    <span className="cover notch">
      {post.cover_image
        ? <img src={post.cover_image} alt="" loading="lazy" />
        : <span className="cover-generated">{post.category || post.title}</span>}
    </span>
  );
}

export function PostCard({ post, as: Heading = 'h3' }: { post: PostCardData; as?: ElementType<{ children: ReactNode }> }) {
  return (
    <Link className="card" href={`/blog/${post.slug}`}>
      <PostCover post={post} />
      <span className="card-row">
        <Heading>{post.title}</Heading>
        <Arrow />
      </span>
    </Link>
  );
}
