import { audiences } from './home-content';

export default function WhoWeSupport() {
  return (
    <section className="home-audiences" data-theme="light" aria-labelledby="home-audiences-title">
      <div className="home-audiences-intro">
        <p className="eyebrow">Who we support</p>
        <h2 id="home-audiences-title">Connecting the teams behind infrastructure delivery.</h2>
        <p>ACS supports coordination between project teams, infrastructure delivery and technical handoff.</p>
      </div>
      <ol className="home-audience-grid">
        {audiences.map((audience) => (
          <li key={audience.number}>
            <span className="home-index">{audience.number}</span>
            <h3>{audience.title}</h3>
            <p>{audience.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
