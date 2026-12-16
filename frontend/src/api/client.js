import { CONTACT_INFO, MACHINE_CATEGORIES, MACHINE_IMAGES } from '../data/siteData';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

function mapMachineImage(product) {
  if (product.image) return product;
  return {
    ...product,
    image: product.imageKey ? MACHINE_IMAGES[product.imageKey] ?? null : null,
    alt: product.alt ?? product.name,
  };
}

export async function fetchMachineCategories(signal) {
  const res = await fetch(`${API_BASE}/api/machines`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data) || data.length === 0) {
    return MACHINE_CATEGORIES;
  }
  return data.map((cat) => ({
    ...cat,
    products: (cat.products ?? []).map(mapMachineImage),
  }));
}

export async function fetchSiteSettings(signal) {
  const res = await fetch(`${API_BASE}/api/site-settings`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return {
    whatsappNumber: data.whatsAppNumber || CONTACT_INFO.whatsappNumber,
    phoneDisplay: data.phoneDisplay || CONTACT_INFO.phoneDisplay,
    email: data.email || CONTACT_INFO.email,
    workshopAddress: data.workshopAddress || CONTACT_INFO.workshopAddress,
    factoryAddress: data.factoryAddress || CONTACT_INFO.factoryAddress,
    hours: data.workingHours || CONTACT_INFO.hours,
    region: data.region || CONTACT_INFO.region,
    mapsUrl: data.mapsUrl || CONTACT_INFO.mapsUrl,
  };
}

export async function submitEnquiry(payload, fallbackWhatsappNumber) {
  try {
    const res = await fetch(`${API_BASE}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return { savedToBackend: true, ...data };
  } catch {
    const summary =
      'Hello Praise Engineering Works,\nName: ' +
      payload.name +
      '\nPhone: ' +
      payload.phone +
      '\nEmail: ' +
      (payload.email || '-') +
      '\nMachine: ' +
      payload.machineName +
      '\nMessage: ' +
      (payload.message || '-');
    return {
      savedToBackend: false,
      whatsAppUrl: `https://wa.me/${fallbackWhatsappNumber}?text=${encodeURIComponent(summary)}`,
    };
  }
}
