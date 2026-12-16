import { WHATSAPP_NUMBER } from '../data/siteData';

export default function WhatsAppFloat({ whatsappNumber = WHATSAPP_NUMBER }) {
  return (
    <a
      className="wa-float"
      href={`https://wa.me/${whatsappNumber}?text=Hello%20Praise%20Engineering%20Works%2C%20I%20would%20like%20to%20know%20more%20about%20your%20machines.`}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16 3a13 13 0 0 0-11 19.800L3 29l6.400-2A13 13 0 1 0 16 3zm0 2.400A10.600 10.600 0 1 1 9.500 24l-.4-.3-3.800 1.200 1.200-3.700-.3-.4A10.600 10.600 0 0 1 16 5.400zm-4.200 5.400c-.3 0-.7.100-1 .5s-1.300 1.300-1.300 3.100 1.300 3.600 1.500 3.900 2.600 4.100 6.400 5.600c3.200 1.200 3.800 1 4.500.9.700-.1 2.200-.9 2.500-1.800s.3-1.600.2-1.800-.3-.3-.7-.5-2.200-1.100-2.500-1.200-.6-.1-.8.200-1 1.200-1.200 1.500-.4.300-.8.100a8.600 8.600 0 0 1-4.300-3.800c-.3-.6.300-.6.900-1.700.1-.2 0-.4 0-.5l-1.100-2.700c-.3-.6-.6-.6-.8-.6z"
        />
      </svg>
    </a>
  );
}
