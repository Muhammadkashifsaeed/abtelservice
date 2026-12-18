import Link from 'next/link';
import { Activity, ArrowUpRight, Boxes, Cable, CheckCheck, CloudCog, Network, Workflow } from 'lucide-react';
import { capabilities } from './home-content';

const icons = { deployment: Cable, network: Network, automation: Workflow, platform: CloudCog, observability: Activity, validation: CheckCheck };

export default function HomeCapabilities() {
  return (
    <section className="home-capabilities" id="capabilities" data-theme="light" aria-labelledby="home-capabilities-title">
      <div className="home-section-heading">
        <div>
          <p className="eyebrow">Capabilities</p>
          <h2 id="home-capabilities-title">Infrastructure, from deployment through operations.</h2>
        </div>
        <p>Six connected service areas bring field delivery, automation and technical handoff into one view.</p>
      </div>
      <ol className="home-capability-grid">
        {capabilities.map((capability) => {
          const Icon = icons[capability.icon];
          return (
            <li key={capability.number}>
              <Link href={capability.href} className="home-capability-card">
                <div className="home-capability-top">
                  <span className="home-index">{capability.number}</span>
                  <span className="home-capability-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.5} /></span>
                </div>
                <h3>{capability.title}</h3>
                <p>{capability.summary}</p>
                <span className="home-capability-link">Explore capability <ArrowUpRight size={17} aria-hidden="true" /></span>
              </Link>
            </li>
          );
        })}
      </ol>
      <p className="home-capability-note"><Boxes size={16} aria-hidden="true" /> Scope and support are defined with each project.</p>
    </section>
  );
}
