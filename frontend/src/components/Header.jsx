import pewMark from '../assets/pew-mark.png';
import { NAV_LINKS } from '../data/siteData';

export default function Header({ activeHref = '#top' }) {
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top" aria-label="Praise Engineering Works home">
          <img className="mark" src={pewMark} alt="PEW logo" />
          <span>Praise Engineering Works</span>
        </a>
        <nav aria-label="Main">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={isActive ? 'is-active' : undefined}
                aria-current={isActive ? 'location' : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
        <a className="btn" href="#contact">
          Request quote
        </a>
      </div>
    </header>
  );
}
