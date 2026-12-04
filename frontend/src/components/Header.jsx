import pewMark from '../assets/pew-mark.png';
import { NAV_LINKS } from '../data/siteData';

export default function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top" aria-label="Praise Engineering Works home">
          <img className="mark" src={pewMark} alt="PEW logo" />
          <span>Praise Engineering Works</span>
        </a>
        <nav aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="top-name" href="#top" aria-label="Praise Engineering Works">
          <b>Praise</b>
          <span>Engineering Works</span>
        </a>
      </div>
    </header>
  );
}
