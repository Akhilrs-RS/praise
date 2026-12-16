import { GALLERY_SHOTS } from '../data/siteData';

export default function GallerySection({ shots = GALLERY_SHOTS }) {
  return (
    <section id="gallery">
      <div className="wrap">
        <h2>Machinery gallery</h2>
        <p className="lead">Models built and supplied from our workshop.</p>
        <div className="gal" id="gal-grid">
          {shots.map((shot) => (
            <figure key={shot.alt} className="panel">
              <img src={shot.src} alt={shot.alt} loading="lazy" />
              <figcaption>{shot.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
