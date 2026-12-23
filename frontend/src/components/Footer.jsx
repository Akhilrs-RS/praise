import pewMark from '../assets/pew-mark.png';
import { CONTACT_INFO, MACHINE_CATEGORIES, NAV_LINKS } from '../data/siteData';

export default function Footer({
  categories = MACHINE_CATEGORIES,
  contactInfo = CONTACT_INFO,
}) {
  const year = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello Praise Engineering Works, I would like to enquire about your machines.'
  )}`;
  const catalogueUrl = `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello, please send me the Praise Engineering Works product catalogue.'
  )}`;

  const quickLinks = [
    ...NAV_LINKS,
    { href: '#why', label: 'Why Choose PEW' },
    { href: '#manufacturing', label: 'Workshop Fabrication' },
  ];

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand" data-animate="slide-left">
            <a className="footer-logo" href="#top" aria-label="Praise Engineering Works home">
              <img className="mark" src={pewMark} alt="PEW logo" />
              <span>Praise Engineering Works</span>
            </a>
            <p className="footer-desc">
              Manufacturer of hydraulic brick presses, hollow and solid concrete block machines,
              interlock vibrator tables, pan &amp; hopper mixers, soil sieving machines, mud brick
              presses, custom moulds, and Arbana site trolleys.
            </p>
            <div className="footer-cta-row">
              <a className="btn sm" href="#contact">
                Get a quote &rarr;
              </a>
              <a
                className="btn sm btn-outline"
                href={whatsappUrl}
                target="_blank"
                rel="noopener"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="footer-col" data-animate="card" style={{ '--stagger': 1 }}>
            <h3>Navigation</h3>
            <nav aria-label="Footer navigation">
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer-col" data-animate="card" style={{ '--stagger': 2 }}>
            <h3>Machinery</h3>
            <ul className="footer-links">
              {categories.map((cat) => (
                <li key={cat.slug ?? cat.title}>
                  <a href="#machines">{cat.title}</a>
                </li>
              ))}
              <li>
                <a className="footer-accent-link" href="#machines">
                  All machines &amp; specs &rarr;
                </a>
              </li>
              <li>
                <a href={catalogueUrl} target="_blank" rel="noopener">
                  Request PDF catalogue
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col" data-animate="card" style={{ '--stagger': 3 }}>
            <h3>Contact &amp; Workshop</h3>
            <address className="footer-address">
              <dl>
                {contactInfo.phoneDisplay && (
                  <>
                    <dt>Phone / WhatsApp</dt>
                    <dd>
                      <a href={`tel:${contactInfo.phoneDisplay.replace(/\s+/g, '')}`}>
                        {contactInfo.phoneDisplay}
                      </a>
                    </dd>
                  </>
                )}
                {contactInfo.email && (
                  <>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                    </dd>
                  </>
                )}
                {contactInfo.workshopAddress && (
                  <>
                    <dt>Workshop Address</dt>
                    <dd>{contactInfo.workshopAddress}</dd>
                  </>
                )}
                {contactInfo.factoryAddress && (
                  <>
                    <dt>Factory Address</dt>
                    <dd>{contactInfo.factoryAddress}</dd>
                  </>
                )}
                <dt>Location</dt>
                <dd>{contactInfo.region}</dd>
                <dt>Working Hours</dt>
                <dd>{contactInfo.hours}</dd>
                <dt>Directions</dt>
                <dd>
                  <a
                    className="maplink"
                    href={contactInfo.mapsUrl}
                    target="_blank"
                    rel="noopener"
                  >
                    Open on Google Maps
                  </a>
                </dd>
              </dl>
            </address>
          </div>
        </div>

        <div className="footer-bottom" data-animate="footer-reveal">
          <span>
            <span className="rule" />
            &copy; {year} Praise Engineering Works. All rights reserved.
          </span>
          <span className="footer-meta">
            In-House Fabrication &middot; Custom Moulds &middot; Spares &amp; Field Support
            <a className="footer-top-link" href="#top">
              Back to top &uarr;
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
