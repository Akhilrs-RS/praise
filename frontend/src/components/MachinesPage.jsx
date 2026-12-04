import { MACHINE_CATEGORIES, WHATSAPP_NUMBER } from '../data/siteData';
import { useLiquidButton } from '../hooks/useLiquidButton';

export default function MachinesPage({ hidden, onQuoteClick }) {
  const btnHandlers = useLiquidButton();

  return (
    <div id="view-machines" hidden={hidden}>
      <section id="products" className="mpage">
        <div className="wrap">
          <div className="mtools">
            <a className="btn back" href="#top" {...btnHandlers}>
              &larr; Back to home
            </a>
            <a
              className="btn"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%2C%20please%20send%20me%20the%20Praise%20Engineering%20Works%20product%20catalogue.`}
              {...btnHandlers}
            >
              Request product catalogue (PDF)
            </a>
          </div>
          <h2 className="rv">Our machines</h2>
          <p className="lead rv">
            Hollow block, concrete block and brick making machines, plus mixers, moulds and
            trolleys. Each machine is supplied with the accessories it needs, and a quotation is
            available for every model.
          </p>

          {MACHINE_CATEGORIES.map((category) => (
            <div key={category.title}>
              <div className="cat rv">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <div className="products">
                {category.products.map((product) => (
                  <div key={product.name} className="p">
                    {product.image && (
                      <img
                        className="shot"
                        src={product.image}
                        alt={product.alt}
                        loading="lazy"
                      />
                    )}
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="acc">
                      <b>Accessories:</b> {product.accessories}
                    </div>
                    <ul className="spec">
                      {product.specs.map((spec) => (
                        <li key={spec.label}>
                          <b>{spec.label}</b> <span className="ph">{spec.value}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      className="btn sm"
                      href="#contact"
                      data-product={product.name}
                      onClick={() => onQuoteClick(product.name)}
                      {...btnHandlers}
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
