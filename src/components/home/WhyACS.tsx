import { ArrowLink, Divider } from '@/components/ui';
import { valuePillars } from './home-content';

export default function WhyACS() {
  return (
    <section className="build dark home-why" data-theme="dark" aria-labelledby="home-why-title">
      <Divider at="70%" />
      <p className="eyebrow">Why ACS</p>
      <h2 className="display" id="home-why-title">Clear delivery across physical and digital infrastructure.</h2>
      <p className="lead">Bring field understanding, software engineering and accountable workflows together from planning through handoff.</p>
      <div className="home-why-grid">
        <p className="build-note">A practical approach that keeps responsibilities, evidence and operational readiness visible.</p>
        <ul>
          {valuePillars.map((pillar, index) => (
            <li key={pillar}>
              <Divider at="30%" />
              <span className="home-index">0{index + 1}</span>
              <h3>{pillar}</h3>
            </li>
          ))}
        </ul>
      </div>
      <ArrowLink to="/about">About ACS</ArrowLink>
    </section>
  );
}
