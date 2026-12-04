import { GALLERY_SHOTS, GALLERY_TILES } from '../data/siteData';

export default function GallerySection() {
  return (
    <section id="gallery">
      <div className="wrap">
        <h2 className="rv">Gallery &amp; projects</h2>
        <p className="lead rv">Our machines, factory and customer installations.</p>
        <div className="gal" id="gal-grid">
          {GALLERY_SHOTS.map((shot) => (
            <figure key={shot.alt} className="rv glass">
              <img src={shot.src} alt={shot.alt} loading="lazy" />
              <figcaption>{shot.alt}</figcaption>
            </figure>
          ))}
          {GALLERY_TILES.map((tile) => (
            <div key={tile.title} className="rv glass tile">
              <h3>{tile.title}</h3>
              <p>
                <span className="ph">{tile.placeholder}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
