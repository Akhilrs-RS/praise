import { MACHINE_CATEGORIES, WHATSAPP_NUMBER } from '../data/siteData';

export default function MachinesPage({
  hidden,
  categories = MACHINE_CATEGORIES,
  whatsappNumber = WHATSAPP_NUMBER,
  onQuoteClick,
}) {
  return (
    <div id="view-machines" hidden={hidden}>
      <section id="products" className="mpage">
        <div className="wrap">
          <div className="mtools" data-animate="reveal">
            <a className="btn btn-outline" href="#top">
              &larr; Back to home
            </a>
            <a
              className="btn btn-outline"
              href={`https://wa.me/${whatsappNumber}?text=Hello%2C%20please%20send%20me%20the%20Praise%20Engineering%20Works%20product%20catalogue.`}
              target="_blank"
              rel="noopener"
            >
              Request product catalogue (PDF)
            </a>
          </div>
          <h2 data-animate="reveal">Our machines</h2>
          <p className="lead" data-animate="reveal">
            Hydraulic brick machines, hollow and solid block presses, mixers, moulds, and site
            trolleys. Every model is supplied with matching accessories and spares.
          </p>

          {categories.map((category) => (
            <div key={category.slug ?? category.title}>
              <div className="cat" data-animate="reveal">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <div className="products">
                {(category.products ?? []).map((product, idx) => (
                  <div
                    key={product.slug ?? product.name}
                    className="p"
                    data-animate="card"
                    style={{ '--stagger': idx % 3 }}
                  >
                    {product.image && (
                      <div className="p-media">
                        <img
                          className="shot"
                          src={product.image}
                          alt={product.alt ?? product.name}
                          loading="lazy"
                        />
                      </div>
                    )}
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="acc">
                      <b>Accessories:</b> {product.accessories}
                    </div>
                    {product.specs && product.specs.length > 0 && (
                      <ul className="spec">
                        {product.specs.map((spec) => (
                          <li key={spec.label}>
                            <b>{spec.label}</b> {spec.value}
                          </li>
                        ))}
                      </ul>
                    )}
                    <a
                      className="btn sm"
                      href="#contact"
                      data-product={product.name}
                      onClick={() => onQuoteClick(product.name)}
                    >
                      Get a quote
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
