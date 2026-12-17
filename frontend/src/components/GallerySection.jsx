import { GALLERY_SHOTS } from '../data/siteData';

export default function GallerySection({ shots = GALLERY_SHOTS }) {
  return (
    <section id="gallery">
      <div className="wrap">
        <h2 data-animate="reveal">Machinery gallery</h2>
        <p className="lead" data-animate="reveal">
          Models built and supplied from our workshop.
        </p>
        <div className="gal" id="gal-grid">
          {shots.map((shot, idx) => (
            <figure
              key={shot.alt}
              className="panel"
              data-animate="card"
              style={{ '--stagger': idx % 4 }}
            >
              <div className="gal-media">
                <img src={shot.src} alt={shot.alt} loading="lazy" />
              </div>
              <figcaption>{shot.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
