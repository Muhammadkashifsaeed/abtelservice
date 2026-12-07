'use client';

import { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite, useText } from '@/lib/site';
import { telLink, whatsappLink } from '@/lib/utils';
import { navLinks } from './Header';
import { ArrowLink, Divider } from './ui';

const socials = [['settings.instagram', 'Instagram'], ['settings.facebook', 'Facebook'], ['settings.linkedin', 'LinkedIn']];
const contactSocials = [['settings.facebook', 'Facebook'], ['settings.instagram', 'Instagram']];

function Wordmark({ text }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const fit = () => {
      el.style.fontSize = '100px';
      const size = (100 * el.parentElement.clientWidth) / el.offsetWidth;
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
  const phone = t('settings.phone');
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
          <a href={`mailto:${t('settings.email')}`}>{t('settings.email')}</a>
          {phone && <a href={telLink(phone)}>{phone}</a>}
          <p>{t('settings.address')}</p>
          <p className="muted">{t('footer.availability')}</p>
          <p className="footer-contact-social">
            {contactSocials.filter(([key]) => t(key)).map(([key, name]) => (
              <a key={key} href={t(key)} target="_blank" rel="noreferrer" aria-label={name}>
                {name === 'Facebook' && (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                )}
                {name === 'Instagram' && (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1.5" />
                  </svg>
                )}
              </a>
            ))}
          </p>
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