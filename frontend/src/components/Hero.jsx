import { HERO_CONTENT } from '../data/siteData';

export default function Hero() {
  const links = [
    { href: '#about', label: 'About PEW' },
    { href: '#manufacturing', label: 'Workshop fabrication' },
    { href: '#services', label: 'Services & spares' },
    { href: '#gallery', label: 'Machine gallery' },
  ];

  return (
    <div id="intro" className="hero">
      <div className="wrap hero-row">
        <div>
          <p className="hero-eyebrow" data-animate="card" style={{ '--stagger': 0 }}>
            {HERO_CONTENT.eyebrow}
          </p>
          <h2 data-animate="card" style={{ '--stagger': 1 }}>
            {HERO_CONTENT.headline}
          </h2>
          <p className="hero-summary" data-animate="card" style={{ '--stagger': 2 }}>
            {HERO_CONTENT.summary}
          </p>
        </div>
        <div className="hero-links" aria-label="Quick section links">
          {links.map((link, idx) => (
            <a
              key={link.href}
              className="btn btn-outline"
              href={link.href}
              data-animate="card"
              style={{ '--stagger': idx }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
