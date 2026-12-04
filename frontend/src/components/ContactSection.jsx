import { ENQUIRY_OPTIONS, WHATSAPP_NUMBER } from '../data/siteData';
import { useLiquidButton } from '../hooks/useLiquidButton';

export default function ContactSection({ selectedMachine, onSelectMachine }) {
  const btnHandlers = useLiquidButton();

  function handleSubmit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const t =
      'Hello Praise Engineering Works,\nName: ' +
      d.get('n') +
      '\nPhone: ' +
      d.get('p') +
      '\nEmail: ' +
      (d.get('e') || '-') +
      '\nMachine: ' +
      d.get('m') +
      '\nMessage: ' +
      (d.get('t') || '-');
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t)}`,
      '_blank',
      'noopener'
    );
  }

  return (
    <section id="contact">
      <div className="wrap contact">
        <div>
          <h2 className="rv">Ask for a quote</h2>
          <p className="lead rv">
            Tell us which machine you need and your daily brick target. We will reply with
            specifications and a price.
          </p>
          <a
            className="btn"
            id="wa"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Praise%20Engineering%20Works%2C%20I%20need%20a%20quote%20for%20a%20machine.`}
            {...btnHandlers}
          >
            Message on WhatsApp
          </a>
        </div>

        <dl className="rv glass">
          <dt>Phone / WhatsApp</dt>
          <dd>
            <span className="ph">+91 00000 00000</span>
          </dd>
          <dt>Email</dt>
          <dd>
            <span className="ph">info@yourdomain.com</span>
          </dd>
          <dt>Workshop address</dt>
          <dd>
            <span className="ph">Your workshop address, town, state, PIN</span>
          </dd>
          <dt>Hours</dt>
          <dd>
            <span className="ph">Mon to Sat, 9 am to 6 pm</span>
          </dd>
          <dt>Factory address</dt>
          <dd>
            <span className="ph">Your factory address</span>
          </dd>
          <dt>Google Maps</dt>
          <dd>
            <a
              className="maplink"
              href="https://www.google.com/maps/search/?api=1&query=Praise+Engineering+Works"
              target="_blank"
              rel="noopener"
            >
              Open our location on Google Maps
            </a>
          </dd>
        </dl>

        <form
          className="glass enq rv"
          id="enq"
          aria-labelledby="enq-heading"
          style={{ gridColumn: '1/-1' }}
          onSubmit={handleSubmit}
        >
          <h3 id="enq-heading">Send an enquiry</h3>
          <label htmlFor="enq-n">
            Name
            <input id="enq-n" name="n" autoComplete="name" required />
          </label>
          <label htmlFor="enq-p">
            Phone
            <input id="enq-p" name="p" type="tel" inputMode="tel" autoComplete="tel" required />
          </label>
          <label htmlFor="enq-e">
            Email
            <input
              id="enq-e"
              name="e"
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
            />
          </label>
          <label htmlFor="enq-m">
            Machine
            <select
              name="m"
              id="enq-m"
              value={selectedMachine}
              onChange={(e) => onSelectMachine(e.target.value)}
            >
              {ENQUIRY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
          <label htmlFor="enq-t" className="full">
            Message
            <textarea id="enq-t" name="t" rows={3} />
          </label>
          <button className="btn" type="submit" {...btnHandlers}>
            Send enquiry on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
