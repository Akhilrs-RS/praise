import { useMemo, useState } from 'react';
import bannerLogo from '../assets/banner-logo.webp';
import { BANNER_HIGHLIGHTS, MACHINE_CATEGORIES } from '../data/siteData';
import BannerGears from './BannerGears';

export default function Banner({ categories = MACHINE_CATEGORIES, onQuoteClick }) {
  const featured = useMemo(() => {
    return categories
      .map((cat) => {
        const product = (cat.products ?? []).find((p) => Boolean(p.image));
        return product ? { ...product, categoryTitle: cat.title } : null;
      })
      .filter(Boolean)
      .slice(0, 4);
  }, [categories]);

  const [activeIndex, setActiveIndex] = useState(0);
  const current = featured[activeIndex] ?? featured[0] ?? null;

  return (
    <section className="banner" aria-label="Praise Engineering Works overview">
      <BannerGears />
      <div className="banner-inner wrap">
        <div className="banner-grid">
          <div className="banner-main">
            <div className="banner-brand-row">
              <img className="banner-logo" src={bannerLogo} alt="Praise Engineering Works" />
              <p className="banner-eyebrow">In-House Machinery Workshop · Kerala, India</p>
            </div>
            <h1 className="banner-title">
              Brick, block &amp; interlock machines built for daily yard output.
            </h1>
            <p className="banner-lead">
              Hydraulic brick presses, concrete &amp; pan mixers, interlock vibrator tables, soil
              sieves, and site trolleys—fabricated, assembled, and load-tested under one roof.
            </p>
            <div className="banner-actions">
              <a className="btn" href="#machines">
                Explore machines <span aria-hidden="true">&rarr;</span>
              </a>
              <a className="btn btn-outline" href="#contact">
                Request a quote
              </a>
              <a className="banner-scroll-link" href="#intro">
                Workshop details &darr;
              </a>
            </div>
          </div>

          {current && (
            <div className="banner-showcase panel" aria-label="Featured workshop machines">
              <div className="showcase-media">
                <img
                  src={current.image}
                  alt={current.alt ?? current.name}
                  className="showcase-img"
                />
              </div>

              <div className="showcase-content">
                <div className="showcase-top">
                  <span className="showcase-kicker">{current.categoryTitle}</span>
                  <span className="showcase-count">
                    0{activeIndex + 1} / 0{featured.length}
                  </span>
                </div>

                <div className="showcase-body">
                  <h3>{current.name}</h3>
                  <p>{current.description}</p>
                </div>

                <div className="showcase-footer">
                  <span className="showcase-acc">
                    <b>Includes:</b> {current.accessories}
                  </span>
                  <a
                    className="btn sm"
                    href="#contact"
                    onClick={() => onQuoteClick?.(current.name)}
                  >
                    Get quote &rarr;
                  </a>
                </div>
              </div>

              {featured.length > 1 && (
                <div className="showcase-tabs" role="tablist" aria-label="Switch featured machine">
                  {featured.map((item, idx) => (
                    <button
                      key={item.slug ?? item.name}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      className={`showcase-tab${idx === activeIndex ? ' is-active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="banner-strip" aria-label="Workshop highlights">
          {BANNER_HIGHLIGHTS.map((item, idx) => (
            <div key={item.label} className="banner-stat" style={{ '--stat-i': idx }}>
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
