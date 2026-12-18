import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function HomeProjectCTA() {
  return (
    <section className="home-project-cta dark" data-theme="dark" aria-labelledby="home-project-cta-title">
      <div>
        <p className="eyebrow">Start a conversation</p>
        <h2 id="home-project-cta-title">Have an infrastructure project to discuss?</h2>
      </div>
      <div className="home-project-cta-side">
        <p>Share the project scope, site city or region, required work packages, project phase and schedule constraints. Please do not send credentials or sensitive site details.</p>
        <div className="home-project-cta-actions">
          <Link className="button" href="/consultation">Discuss a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link className="arrow-link" href="/contact">Contact ACS <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
