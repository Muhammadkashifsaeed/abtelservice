import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectExperiencePreview() {
  return (
    <section className="home-experience" data-theme="light" aria-labelledby="home-experience-title">
      <div className="home-experience-heading">
        <p className="eyebrow">Project Experience</p>
        <h2 id="home-experience-title">Infrastructure Delivery, Backed by Evidence</h2>
      </div>
      <div className="home-experience-placeholder">
        <span className="home-experience-mark" aria-hidden="true">ACS</span>
        <div>
          <p className="home-index">Project examples</p>
          <h3>Client-approved project examples will appear here.</h3>
          <p>ACS project evidence is being prepared for publication. No customer, site or delivery claims are shown until approved.</p>
        </div>
        <Link href="/work" aria-label="View project experience"><ArrowUpRight size={22} aria-hidden="true" /></Link>
      </div>
      <Link className="home-experience-all" href="/work">Explore Project Experience <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </section>
  );
}
