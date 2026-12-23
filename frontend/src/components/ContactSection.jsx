import { useState } from 'react';
import { CONTACT_INFO, ENQUIRY_OPTIONS } from '../data/siteData';
import { submitEnquiry } from '../api/client';

export default function ContactSection({
  selectedMachine,
  onSelectMachine,
  contactInfo = CONTACT_INFO,
  enquiryOptions = ENQUIRY_OPTIONS,
}) {
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);

    const payload = {
      name: String(d.get('n') ?? '').trim(),
      phone: String(d.get('p') ?? '').trim(),
      email: String(d.get('e') ?? '').trim() || null,
      machineName: String(d.get('m') ?? selectedMachine).trim(),
      message: String(d.get('t') ?? '').trim() || null,
    };

    setSubmitting(true);
    setSubmitResult(null);

    try {
      const result = await submitEnquiry(payload, contactInfo.whatsappNumber);
      setSubmitResult(result);
      if (result.savedToBackend) {
        form.reset();
      } else if (result.whatsAppUrl) {
        window.open(result.whatsAppUrl, '_blank', 'noopener');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact">
      <div className="wrap contact">
        <div data-animate="slide-left">
          <h2>Ask for a quote</h2>
          <p className="lead">
            Tell us which machine you need, your block or brick sizes, and your daily output target.
            We will share machine details and pricing.
          </p>
          <a
            className="btn"
            id="wa"
            href={`https://wa.me/${contactInfo.whatsappNumber}?text=Hello%20Praise%20Engineering%20Works%2C%20I%20need%20a%20quote%20for%20a%20machine.`}
            target="_blank"
            rel="noopener"
          >
            Message on WhatsApp
          </a>
        </div>

        <dl className="panel" data-animate="slide-right">
          {contactInfo.phoneDisplay && (
            <>
              <dt>Phone / WhatsApp</dt>
              <dd>{contactInfo.phoneDisplay}</dd>
            </>
          )}
          {contactInfo.email && (
            <>
              <dt>Email</dt>
              <dd>{contactInfo.email}</dd>
            </>
          )}
          {contactInfo.workshopAddress && (
            <>
              <dt>Workshop address</dt>
              <dd>{contactInfo.workshopAddress}</dd>
            </>
          )}
          {contactInfo.factoryAddress && (
            <>
              <dt>Factory address</dt>
              <dd>{contactInfo.factoryAddress}</dd>
            </>
          )}
          <dt>Location</dt>
          <dd>{contactInfo.region}</dd>
          <dt>Working hours</dt>
          <dd>{contactInfo.hours}</dd>
          <dt>Enquiries</dt>
          <dd>Send requirements via the form below or WhatsApp</dd>
          <dt>Directions</dt>
          <dd>
            <a className="maplink" href={contactInfo.mapsUrl} target="_blank" rel="noopener">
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
          <h3 id="enq-heading" data-animate="reveal">
            Send an enquiry
          </h3>
          <label htmlFor="enq-n" data-animate="card" style={{ '--stagger': 0 }}>
            Name
            <input id="enq-n" name="n" autoComplete="name" required />
          </label>
          <label htmlFor="enq-p" data-animate="card" style={{ '--stagger': 1 }}>
            Phone
            <input id="enq-p" name="p" type="tel" inputMode="tel" autoComplete="tel" required />
          </label>
          <label htmlFor="enq-e" data-animate="card" style={{ '--stagger': 0 }}>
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
          <label htmlFor="enq-m" data-animate="card" style={{ '--stagger': 1 }}>
            Machine
            <select
              name="m"
              id="enq-m"
              value={selectedMachine}
              onChange={(e) => onSelectMachine(e.target.value)}
            >
              {enquiryOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
          <label htmlFor="enq-t" className="full" data-animate="reveal">
            Block sizes, daily target &amp; notes
            <textarea id="enq-t" name="t" rows={3} />
          </label>
          <div className="full flex flex-wrap items-center gap-4" data-animate="footer-reveal">
            <button className="btn" type="submit" disabled={submitting}>
              {submitting ? 'Sending enquiry...' : 'Send enquiry'}
            </button>
            {submitResult?.savedToBackend && (
              <span className="text-sm text-[#eceff2]">
                Enquiry saved (Ref: PEW-{submitResult.id}).{' '}
                {submitResult.whatsAppUrl && (
                  <a
                    className="maplink"
                    href={submitResult.whatsAppUrl}
                    target="_blank"
                    rel="noopener"
                  >
                    Also open in WhatsApp
                  </a>
                )}
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
