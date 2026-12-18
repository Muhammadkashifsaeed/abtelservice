'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite, useText } from '@/lib/site';
import type { ContentKey } from '@/lib/site';
import { whatsappLink } from '@/lib/utils';
import { capabilities } from '@/components/home/home-content';

export const navLinks = [
  ['/', 'nav.home'], ['/services', 'nav.services'], ['/work', 'nav.work'],
  ['/blog', 'nav.blog'], ['/about', 'nav.about'], ['/contact', 'nav.contact'],
] as const;

export function isNavigationLinkActive(pathname: string, href: string): boolean {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

const pageTitles = {
  '/': 'settings.brand_short',
  '/about': 'nav.about',
  '/services': 'nav.services',
  '/work': 'nav.work',
  '/blog': 'nav.blog',
  '/contact': 'nav.contact',
  '/consultation': 'nav.consultation',
} as const satisfies Record<string, ContentKey>;

function getPageTitle(pathname: string): ContentKey {
  if (pathname.startsWith('/services/')) return 'nav.services';
  if (pathname.startsWith('/blog/')) return 'nav.blog';
  return pageTitles[pathname as keyof typeof pageTitles] || 'settings.brand_short';
}

export default function Header() {
  const t = useText();
  const { content } = useSite();
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [scrolled, setScrolled] = useState(false);
  const [goingDown, setGoingDown] = useState(false);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    const read = () => {
      frame = 0;
      const y = 44;
      const behind = [...document.querySelectorAll<HTMLElement>('[data-theme]')].findLast((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      });
      setTheme(behind?.dataset.theme === 'dark' ? 'dark' : 'light');
      if (Math.abs(window.scrollY - lastY) > 4) {
        setGoingDown(window.scrollY > lastY && window.scrollY > 120);
        lastY = window.scrollY;
      }
      setScrolled(window.scrollY > window.innerHeight * 0.25);
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    read();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, [pathname]);

  const close = () => dialog.current?.close();
  useEffect(close, [pathname]);

  const brand = t('settings.brand');
  const whatsapp = whatsappLink(content);
  const currentPageTitle = String(t(getPageTitle(pathname)));

  return (
    <header className={`header on-${theme} ${pathname === '/' && !scrolled ? 'is-large' : ''} ${goingDown ? 'is-down' : ''}`}>
      <Link className="logo" href="/" aria-label={brand}>
        <img className="logo-dark" src={t('settings.logo_dark')} alt="" />
        <img className="logo-light" src={t('settings.logo')} alt="" />
      </Link>
      <button
        className="menu-button" type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls="site-navigation-menu"
        aria-label={open ? 'Close navigation menu' : `Open menu, current page: ${currentPageTitle}`}
        onClick={() => {
          if (dialog.current?.open) {
            close();
            return;
          }
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <span>{currentPageTitle}</span>
        <svg viewBox="0 0 22 12" width="22" height="12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M1 3.500h11l2-2h7M1 10.500h7l2-2h11" />
        </svg>
      </button>

      <dialog id="site-navigation-menu" ref={dialog} className="menu dark" aria-label="Navigation menu" onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="menu-inner">
          <button className="menu-button" type="button" aria-label="Close menu" onClick={close}>
            <span>Close</span>
            <svg viewBox="0 0 22 12" width="22" height="12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <path d="m6 1 10 10M16 1 6 11" />
            </svg>
          </button>
          <nav className="menu-main" aria-label="Primary">
            {navLinks.map(([to, key]) => {
              const active = isNavigationLinkActive(pathname, to);
              return <Link key={to} href={to} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined} onClick={close}>{t(key)}</Link>;
            })}
          </nav>
          <nav className="menu-services" aria-label="Infrastructure services">
            {capabilities.map((capability) => {
              const active = isNavigationLinkActive(pathname, capability.href);
              return (
                <Link key={capability.href} href={capability.href} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined} onClick={close}>
                  {capability.title}
                </Link>
              );
            })}
          </nav>
          <div className="menu-contact">
            <a href={`mailto:${t('settings.email')}`}>{t('settings.email')}</a>
            {whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer">{t('contact.label.whatsapp')}</a>}
          </div>
          <Link className="button" href="/consultation" aria-current={pathname === '/consultation' ? 'page' : undefined} onClick={close}>{t('nav.consultation')}</Link>
        </div>
      </dialog>
    </header>
  );
}
