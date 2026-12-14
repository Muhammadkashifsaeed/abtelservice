'use client';

import { Divider } from '@/components/ui';

const customerLogos = [
  { src: '/uploads/1.png', alt: 'Vistacart Online' },
  { src: '/uploads/2.png', alt: 'Lumina Creative Agency' },
  { src: '/uploads/3.png', alt: 'Cerebrox AI' },
  { src: '/uploads/4.png', alt: 'Nexa Communications' },
  { src: '/uploads/5.png', alt: 'Medtech Solutions' },
  { src: '/uploads/6.png', alt: 'Aerius Spaceworks' },
  { src: '/uploads/7.png', alt: 'Shieldbyte Security' },
  { src: '/uploads/8.png', alt: 'Solarflux Energy' },
  { src: '/uploads/9.png', alt: 'Green-Harvest Farms' },
  { src: '/uploads/10.png', alt: 'Pinnacle Wealth Partners' },
  { src: '/uploads/health center.png', alt: 'Health Center', zoom: true },
];

export default function Customers() {
  return (
    <section className="home-customers" data-theme="light" aria-labelledby="home-customers-heading">
      <div className="home-customers-head">
        <Divider at="50%" />
        <h2 id="home-customers-heading" className="home-customers-title">
          Join our happy customers
        </h2>
        <p className="home-customers-sub">
          Trusted by ambitious startups, agencies, and enterprises worldwide.
        </p>
      </div>

      <div className="home-customers-marquee">
        <div className="home-customers-track">
          <ul className="home-customers-group">
            {customerLogos.map((logo, i) => (
              <li key={i} className={`home-customers-item${logo.zoom ? ' home-customers-item--zoom' : ''}`}>
                <img src={logo.src} alt={logo.alt} loading="lazy" />
              </li>
            ))}
          </ul>
          <ul className="home-customers-group" aria-hidden="true">
            {customerLogos.map((logo, i) => (
              <li key={`dup-${i}`} className={`home-customers-item${logo.zoom ? ' home-customers-item--zoom' : ''}`}>
                <img src={logo.src} alt="" loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
