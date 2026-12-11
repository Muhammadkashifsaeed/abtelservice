'use client';

import { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite, useText } from '@/lib/site';
import { whatsappLink } from '@/lib/utils';
import { navLinks } from './Header';
import { ArrowLink, Divider } from './ui';

const socials = [['settings.instagram', 'Instagram'], ['settings.facebook', 'Facebook'], ['settings.linkedin', 'LinkedIn']];
const contactSocials = [['settings.facebook', 'Facebook'], ['settings.instagram', 'Instagram']];

function Wordmark({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const fit = () => {
      el.style.fontSize = '100px';
      const size = (100 * parent.clientWidth) / el.offsetWidth;
      el.style.fontSize = `${Math.min(size, innerHeight * 0.8)}px`;
    };
    fit();
    document.fonts.ready.then(fit);
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, [text]);
  return <div className="wordmark" aria-hidden="true" style={{ textAlign: 'center', width: '100%' }}><span ref={ref}>{text}</span></div>;
}

export default function Footer() {
  const t = useText();
  const { content, services } = useSite();
  const pathname = usePathname();
  const whatsapp = whatsappLink(content);
  const hasForm = ['/contact', '/consultation'].includes(pathname) || pathname.startsWith('/services/');

  return (
    <footer className="footer dark" data-theme="dark">
      {!hasForm && (
        <section className="cta">
          <Divider at="28%" />
          <h2>{t('cta.title')}</h2>
          <div>
            <p className="lead">{t('cta.text')}</p>
            <div className="cta-links">
              <Link className="button" href="/consultation">{t('cta.button')}</Link>
              {whatsapp && <ArrowLink href={whatsapp}>{t('cta.whatsapp')}</ArrowLink>}
            </div>
          </div>
        </section>
      )}

      <div className="footer-grid">
        <div className="footer-contact">
          <a className="footer-contact-item footer-contact-email" href={`mailto:${t('settings.email')}`}>
            <span className="footer-contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <span>{t('settings.email')}</span>
          </a>
          <p className="footer-contact-item">
            <span className="footer-contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <span>{t('settings.address')}</span>
          </p>
          <p className="muted">{t('footer.availability')}</p>
          <div className="footer-contact-social">
            {contactSocials.filter(([key]) => t(key)).map(([key, name]) => (
              <a
                key={key}
                href={t(key)}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                data-brand={name.toLowerCase()}
              >
                {name === 'Facebook' && (
                  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                    <defs>
                      <clipPath id="footer-fb-clip">
                        <circle cx="12" cy="12" r="11" />
                      </clipPath>
                    </defs>
                    <circle cx="12" cy="12" r="11" fill="#1877F2" />
                    <path
                      clipPath="url(#footer-fb-clip)"
                      fill="#ffffff"
                      d="M16.2 15.2l.48-3.12h-3v-2.02c0-.85.42-1.69 1.76-1.69h1.36V5.7s-1.24-.21-2.42-.21c-2.46 0-4.07 1.49-4.07 4.2v2.4H7.5v3.11h2.81V23.5h3.37v-8.3h2.52z"
                    />
                  </svg>
                )}
                {name === 'Instagram' && (
                  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                    <defs>
                      <radialGradient id="footer-ig-grad" cx="30%" cy="107%" r="150%">
                        <stop offset="0%" stopColor="#fdf497" />
                        <stop offset="5%" stopColor="#fdf497" />
                        <stop offset="45%" stopColor="#fd5949" />
                        <stop offset="60%" stopColor="#d6249f" />
                        <stop offset="90%" stopColor="#285AEB" />
                      </radialGradient>
                    </defs>
                    <rect x="1" y="1" width="22" height="22" rx="6" fill="url(#footer-ig-grad)" />
                    <rect x="5.5" y="5.5" width="13" height="13" rx="3.8" fill="none" stroke="#ffffff" strokeWidth="1.7" />
                    <circle cx="12" cy="12" r="3.2" fill="none" stroke="#ffffff" strokeWidth="1.7" />
                    <circle cx="15.85" cy="8.15" r="1.05" fill="#ffffff" />
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>
        <nav className="footer-main" aria-label="Footer">
          {navLinks.map(([to, key]) => <Link key={to} href={to}>{t(key)}</Link>)}
        </nav>
        <nav className="footer-services" aria-label={t('nav.services')}>
          {services.map((s) => <Link key={s.id} href={`/services/${s.slug}`}>{s.title}</Link>)}
        </nav>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {t('footer.copyright')}</p>
        <nav className="footer-legal-links" aria-label="Legal">
          <a className="footer-legal-link" href="/privacy-policy.html">
            <span>Privacy Policy</span>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" /></svg>
          </a>
          <a className="footer-legal-link" href="/terms-and-conditions.html">
            <span>Terms and Conditions</span>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" /></svg>
          </a>
        </nav>
      </div>
      <Wordmark text={t('settings.brand_short')} />

      {whatsapp && t('settings.whatsapp_float') && (
        <a className="whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label={t('cta.whatsapp')}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3a9 9 0 0 0-7.700 13.600L3 21l4.500-1.200A9 9 0 1 0 12 3Z" />
            <path fill="currentColor" stroke="none" d="M8.700 7.300c.3-.3.8-.3 1 .1l.8 1.600c.1.300.1.600-.1.800l-.6.700c.6 1.300 1.700 2.300 3 2.900l.8-.8c.2-.2.500-.3.800-.1l1.500.8c.4.200.5.600.3 1-.5 1.200-1.500 1.700-2.600 1.500-3-.5-5.700-3.100-6.200-6-.2-1 .3-1.900 1.300-2.500Z" />
          </svg>
        </a>
      )}
    </footer>
  );
}
