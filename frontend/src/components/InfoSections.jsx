import GlassCardGrid from './GlassCardGrid';
import {
  ABOUT_CARDS,
  CLIENT_CARDS,
  MANUFACTURING_CARDS,
  SERVICE_CARDS,
  WHY_CARDS,
} from '../data/siteData';

export function AboutSection() {
  return (
    <section id="about">
      <div className="wrap">
        <h2 className="rv">About Praise Engineering Works</h2>
        <p className="lead rv">
          Praise Engineering Works is a manufacturer of hollow block and concrete block making
          machines, hydraulic brick machines, moulds, mixers and trolleys for brick and block makers
          in India.
        </p>
        <GlassCardGrid cards={ABOUT_CARDS} />
        <p className="lead rv mt-[24px]">
          Established: <span className="ph">year</span> &nbsp;|&nbsp; Experience:{' '}
          <span className="ph">number of years</span> &nbsp;|&nbsp; Leadership and team:{' '}
          <span className="ph">add owner and team details</span>
        </p>
      </div>
    </section>
  );
}

export function WhySection() {
  return (
    <section id="why">
      <div className="wrap">
        <h2 className="rv">Why choose PEW</h2>
        <GlassCardGrid cards={WHY_CARDS} />
      </div>
    </section>
  );
}

export function ManufacturingSection() {
  const cards = MANUFACTURING_CARDS.map((card) =>
    card.placeholders
      ? {
          title: card.title,
          body: (
            <>
              Machines per month: <span className="ph">add</span>. Workshop area:{' '}
              <span className="ph">add</span>. Factory photos can be added here.
            </>
          ),
        }
      : card
  );

  return (
    <section id="manufacturing">
      <div className="wrap">
        <h2 className="rv">Manufacturing &amp; facilities</h2>
        <p className="lead rv">
          Every machine is built in our own workshop, from raw steel to the finished, tested
          machine.
        </p>
        <GlassCardGrid cards={cards} />
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services">
      <div className="wrap">
        <h2 className="rv">Services &amp; spare parts</h2>
        <p className="lead rv">Support that keeps your machines running long after delivery.</p>
        <GlassCardGrid cards={SERVICE_CARDS} />
      </div>
    </section>
  );
}

export function ClientsSection() {
  return (
    <section id="clients">
      <div className="wrap">
        <h2 className="rv">Clients &amp; testimonials</h2>
        <p className="lead rv">What our customers say about working with us.</p>
        <div className="why mt-[28px]">
          {CLIENT_CARDS.map((card, idx) => (
            <div key={idx} className="rv glass">
              <p>
                <span className="ph">{card.placeholder}</span>
              </p>
              <h3>{card.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
