import { HERO_CONTENT } from '../data/siteData';

export default function Hero() {
  return (
    <div id="intro" className="hero">
      <div className="wrap hero-row">
        <div data-animate="reveal">
          <p className="hero-eyebrow">{HERO_CONTENT.eyebrow}</p>
          <h2>{HERO_CONTENT.headline}</h2>
          <p className="hero-summary">{HERO_CONTENT.summary}</p>
        </div>
        <div className="hero-links" data-animate="card" style={{ '--stagger': 1 }} aria-label="Quick section links">
          <a className="btn btn-outline" href="#about">
            About PEW
          </a>
          <a className="btn btn-outline" href="#manufacturing">
            Workshop fabrication
          </a>
          <a className="btn btn-outline" href="#services">
            Services &amp; spares
          </a>
          <a className="btn btn-outline" href="#gallery">
            Machine gallery
          </a>
        </div>
      </div>
    </div>
  );
}
