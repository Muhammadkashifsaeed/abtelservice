'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite, useText } from '@/lib/site';
import { telLink, whatsappLink } from '@/lib/utils';

export const navLinks = [
  ['/', 'nav.home'], ['/services', 'nav.services'], ['/work', 'nav.work'], ['/insight', 'nav.insight'],
  ['/news', 'nav.news'], ['/blog', 'nav.blog'], ['/about', 'nav.about'], ['/contact', 'nav.contact'],
];

const pageTitles: Record<string, string> = {
  '/': 'settings.brand_short',
  '/about': 'nav.about',
  '/services': 'nav.services',
  '/work': 'nav.work',
  '/insight': 'nav.insight',
  '/news': 'nav.news',
  '/blog': 'nav.blog',
  '/contact': 'nav.contact',
  '/consultation': 'nav.consultation',
};

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/services/') && pathname !== '/services') {
    return 'nav.services';
  }
  if (pathname.startsWith('/insight/') && pathname !== '/insight') {
    return 'nav.insight';
  }
  if (pathname.startsWith('/blog/') && pathname !== '/blog') {
    return 'nav.blog';
  }
  return pageTitles[pathname] || 'settings.brand_short';
}

export default function Header() {
  const t = useText();
  const { content, services } = useSite();
  const pathname = usePathname();
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [scrolled, setScrolled] = useState(false);
  const [goingDown, setGoingDown] = useState(false);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    const read = () => {
      frame = 0;
      const y = 44;
      const behind = [...document.querySelectorAll('[data-theme]')].findLast((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      });
      setTheme(behind?.dataset.theme || 'light');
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
  const phone = t('settings.phone');
  const whatsapp = whatsappLink(content);
  const currentPageKey = getPageTitle(pathname);
  const currentPageTitle = t(currentPageKey);

  return (
    <header className={`header on-${theme} ${pathname === '/' && !scrolled ? 'is-large' : ''} ${goingDown ? 'is-down' : ''}`}>
      <Link className="logo" href="/" aria-label={brand}>
        <img className="logo-dark" src={t('settings.logo_dark')} alt="" />
        <img className="logo-light" src={t('settings.logo')} alt="" />
      </Link>
      <button
        className="menu-button" type="button" aria-haspopup="dialog" aria-expanded={open} aria-label="Open menu"
        onClick={() => { dialog.current.showModal(); setOpen(true); }}
      >
        <span>{currentPageTitle}</span>
        <svg viewBox="0 0 22 12" width="22" height="12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M1 3.500h11l2-2h7M1 10.500h7l2-2h11" />
        </svg>
      </button>

      <dialog ref={dialog} className="menu dark" aria-label="Menu" onClose={() => setOpen(false)} onClick={(e) => e.target === dialog.current && close()}>
        <div className="menu-inner">
          <button className="menu-button" type="button" aria-label="Close menu" onClick={close}>
            <span>{currentPageTitle}</span>
            <svg viewBox="0 0 22 12" width="22" height="12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <path d="m6 1 10 10M16 1 6 11" />
            </svg>
          </button>
          <nav className="menu-main" aria-label="Main">
            {navLinks.map(([to, key]) => <Link key={to} href={to} onClick={close}>{t(key)}</Link>)}
          </nav>
          <nav className="menu-services" aria-label={t('nav.services')}>
            {services.map((s) => <Link key={s.id} href={`/services/${s.slug}`} onClick={close}>{s.short_title || s.title}</Link>)}
          </nav>
          <div className="menu-contact">
            <a href={`mailto:${t('settings.email')}`}>{t('settings.email')}</a>
            {phone && <a href={telLink(phone)}>{phone}</a>}
            {whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer">{t('contact.label.whatsapp')}</a>}
          </div>
          <Link className="button" href="/consultation" onClick={close}>{t('nav.consultation')}</Link>
        </div>
      </dialog>
    </header>
  );
}