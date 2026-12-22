import { useEffect, useMemo, useRef, useState } from 'react';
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
import BackToTop from './components/BackToTop';
import { CONTACT_INFO, ENQUIRY_OPTIONS, MACHINE_CATEGORIES } from './data/siteData';
import { fetchMachineCategories, fetchSiteSettings } from './api/client';
import { useScrollAnimations } from './hooks/useScrollAnimations';

function isMachinesHash(hash) {
  const id = hash.replace(/^#/, '');
  return id === 'machines' || id === 'products';
}

export default function App() {
  const [isMachinesView, setIsMachinesView] = useState(() =>
    typeof window !== 'undefined' ? isMachinesHash(window.location.hash) : false
  );
  const [selectedMachine, setSelectedMachine] = useState(ENQUIRY_OPTIONS[0]);
  const [categories, setCategories] = useState(MACHINE_CATEGORIES);
  const [contactInfo, setContactInfo] = useState(CONTACT_INFO);
  const [activeHref, setActiveHref] = useState('#top');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const isFirstRoute = useRef(true);

  useEffect(() => {
    const controller = new AbortController();

    fetchMachineCategories(controller.signal)
      .then((data) => setCategories(data))
      .catch(() => {});

    fetchSiteSettings(controller.signal)
      .then((data) => setContactInfo(data))
      .catch(() => {});

    return () => controller.abort();
  }, []);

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

  const galleryShots = useMemo(
    () =>
      categories.flatMap((cat) =>
        (cat.products ?? [])
          .filter((p) => Boolean(p.image))
          .map((p) => ({ src: p.image, alt: p.alt ?? p.name }))
      ),
    [categories]
  );

  const enquiryOptions = useMemo(() => {
    const names = categories.flatMap((c) => (c.products ?? []).map((p) => p.name));
    if (!names.length) return ENQUIRY_OPTIONS;
    return [...names, 'Spare parts or service', 'Other'];
  }, [categories]);

  const totalMachines = useMemo(
    () => categories.reduce((sum, c) => sum + (c.products?.length ?? 0), 0),
    [categories]
  );

  useScrollAnimations(isMachinesView ? 'machines' : 'home', totalMachines, {
    onActiveHrefChange: setActiveHref,
    onBackToTopChange: setShowBackToTop,
  });

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <Header activeHref={activeHref} />
      <main id="top">
        <div id="view-home" hidden={isMachinesView}>
          <Banner
            categories={categories}
            onQuoteClick={(productName) => setSelectedMachine(productName)}
          />
          <Hero />
          <AboutSection />
          <WhySection />
          <ManufacturingSection />
          <ServicesSection />
          <MachinesCta />
          <GallerySection shots={galleryShots} />
          <ContactSection
            selectedMachine={selectedMachine}
            onSelectMachine={setSelectedMachine}
            contactInfo={contactInfo}
            enquiryOptions={enquiryOptions}
          />
        </div>
        <MachinesPage
          hidden={!isMachinesView}
          categories={categories}
          whatsappNumber={contactInfo.whatsappNumber}
          onQuoteClick={(productName) => setSelectedMachine(productName)}
        />
      </main>
      <Footer categories={categories} contactInfo={contactInfo} />
      <BackToTop visible={showBackToTop} />
      <WhatsAppFloat whatsappNumber={contactInfo.whatsappNumber} />
    </>
  );
}
