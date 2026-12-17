import GlassCardGrid from './GlassCardGrid';
import {
  ABOUT_CARDS,
  MANUFACTURING_CARDS,
  SERVICE_CARDS,
  WHY_CARDS,
} from '../data/siteData';

export function AboutSection() {
  return (
    <section id="about">
      <div className="wrap">
        <h2 data-animate="reveal">About Praise Engineering Works</h2>
        <p className="lead" data-animate="reveal">
          Praise Engineering Works builds hydraulic brick machines, hollow and solid concrete block
          machines, moulds, mixers, soil sieves, and site trolleys for brick and block makers in
          India.
        </p>
        <GlassCardGrid cards={ABOUT_CARDS} />
      </div>
    </section>
  );
}

export function WhySection() {
  return (
    <section id="why">
      <div className="wrap">
        <h2 data-animate="reveal">Why choose PEW</h2>
        <GlassCardGrid cards={WHY_CARDS} />
      </div>
    </section>
  );
}

export function ManufacturingSection() {
  return (
    <section id="manufacturing">
      <div className="wrap">
        <h2 data-animate="reveal">Workshop fabrication</h2>
        <p className="lead" data-animate="reveal">
          Each machine is built in-house, from structural steel cutting and welding through final
          load testing.
        </p>
        <GlassCardGrid cards={MANUFACTURING_CARDS} />
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services">
      <div className="wrap">
        <h2 data-animate="reveal">Services &amp; spare parts</h2>
        <p className="lead" data-animate="reveal">
          Practical support to keep your yard running after delivery.
        </p>
        <GlassCardGrid cards={SERVICE_CARDS} />
      </div>
    </section>
  );
}
