import { HERO_CONTENT } from '../data/siteData';

export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap">
        <p className="hero-eyebrow">{HERO_CONTENT.eyebrow}</p>
        <h1>{HERO_CONTENT.headline}</h1>
        <p className="hero-summary">{HERO_CONTENT.summary}</p>
        <div className="hero-actions">
          <a className="btn big" href="#machines">
            View all machines <span aria-hidden="true">&rarr;</span>
          </a>
          <a className="btn big btn-outline" href="#contact">
            Ask for specifications
          </a>
        </div>
      </div>
    </div>
  );
}
