import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import Hero from './components/Hero';
import MachinesCta from './components/MachinesCta';
import {
  AboutSection,
  ManufacturingSection,
  ServicesSection,
  WhySection,
} from './components/InfoSections';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import MachinesPage from './components/MachinesPage';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import { ENQUIRY_OPTIONS } from './data/siteData';

function isMachinesHash(hash) {
  const id = hash.replace(/^#/, '');
  return id === 'machines' || id === 'products';
}

export default function App() {
  const [isMachinesView, setIsMachinesView] = useState(() =>
    typeof window !== 'undefined' ? isMachinesHash(window.location.hash) : false
  );
  const [selectedMachine, setSelectedMachine] = useState(ENQUIRY_OPTIONS[0]);
  const isFirstRoute = useRef(true);

  useEffect(() => {
    function handleRoute() {
      const hash = window.location.hash;
      const id = hash.replace(/^#/, '');
      const nextIsMachines = isMachinesHash(hash);
      setIsMachinesView(nextIsMachines);

      requestAnimationFrame(() => {
        if (nextIsMachines) {
          window.scrollTo({ top: 0, behavior: 'instant' });
        } else if (id && id !== 'top') {
          const target = document.getElementById(id);
          if (target) {
            target.scrollIntoView({ behavior: isFirstRoute.current ? 'instant' : 'auto' });
          }
        } else if (!isFirstRoute.current) {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
        isFirstRoute.current = false;
      });
    }

    handleRoute();
    window.addEventListener('hashchange', handleRoute);
    return () => window.removeEventListener('hashchange', handleRoute);
  }, []);

  return (
    <>
      <Header />
      <main id="top">
        <div id="view-home" hidden={isMachinesView}>
          <Banner />
          <Hero />
          <AboutSection />
          <WhySection />
          <ManufacturingSection />
          <ServicesSection />
          <MachinesCta />
          <GallerySection />
          <ContactSection
            selectedMachine={selectedMachine}
            onSelectMachine={setSelectedMachine}
          />
        </div>
        <MachinesPage
          hidden={!isMachinesView}
          onQuoteClick={(productName) => setSelectedMachine(productName)}
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
