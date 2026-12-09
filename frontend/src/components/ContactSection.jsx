import { CONTACT_INFO, ENQUIRY_OPTIONS } from '../data/siteData';

export default function ContactSection({ selectedMachine, onSelectMachine }) {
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
      `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(t)}`,
      '_blank',
      'noopener'
    );
  }

  return (
    <section id="contact">
      <div className="wrap contact">
        <div>
          <h2>Ask for a quote</h2>
          <p className="lead">
            Tell us which machine you need, your block or brick sizes, and your daily output target.
            We will share machine details and pricing.
          </p>
          <a
            className="btn"
            id="wa"
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hello%20Praise%20Engineering%20Works%2C%20I%20need%20a%20quote%20for%20a%20machine.`}
            target="_blank"
            rel="noopener"
          >
            Message on WhatsApp
          </a>
        </div>

        <dl className="panel">
          {CONTACT_INFO.phoneDisplay && (
            <>
              <dt>Phone / WhatsApp</dt>
              <dd>{CONTACT_INFO.phoneDisplay}</dd>
            </>
          )}
          {CONTACT_INFO.email && (
            <>
              <dt>Email</dt>
              <dd>{CONTACT_INFO.email}</dd>
            </>
          )}
          {CONTACT_INFO.workshopAddress && (
            <>
              <dt>Workshop address</dt>
              <dd>{CONTACT_INFO.workshopAddress}</dd>
            </>
          )}
          {CONTACT_INFO.factoryAddress && (
            <>
              <dt>Factory address</dt>
              <dd>{CONTACT_INFO.factoryAddress}</dd>
            </>
          )}
          <dt>Location</dt>
          <dd>{CONTACT_INFO.region}</dd>
          <dt>Working hours</dt>
          <dd>{CONTACT_INFO.hours}</dd>
          <dt>Enquiries</dt>
          <dd>Send requirements via the form below or WhatsApp</dd>
          <dt>Directions</dt>
          <dd>
            <a className="maplink" href={CONTACT_INFO.mapsUrl} target="_blank" rel="noopener">
              Open location on Google Maps
            </a>
          </dd>
        </dl>

        <form
          className="panel enq"
          id="enq"
          aria-labelledby="enq-heading"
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
            Email (optional)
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
            Block sizes, daily target &amp; notes
            <textarea id="enq-t" name="t" rows={3} />
          </label>
          <button className="btn" type="submit">
            Send enquiry on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
