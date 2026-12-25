/**
 * Central Business Configuration for Bhagat Motor Repairing Shop
 * -----------------------------------------------------------------
 * Update these values once the shop's final contact details,
 * verified metrics, and Google Maps location are available.
 */

export interface BusinessConfig {
  /** Primary contact phone number in E.164 or dialable format (e.g. "+919876543210") */
  phoneHref: string;
  /** Display placeholder or formatted phone string shown in UI */
  phoneDisplay: {
    en: string;
    hi: string;
  };
  /** WhatsApp number digits only with country code (e.g. "919876543210") */
  whatsappNumber: string;
  whatsappDisplay: {
    en: string;
    hi: string;
  };
  /** Complete workshop address */
  address: {
    en: string;
    hi: string;
  };
  /** Working hours */
  workingHours: {
    en: string;
    hi: string;
  };
  /** Direct Google Maps URL for "Get Directions" button */
  googleMapsDirectionsUrl: string;
  /** Optional Google Maps Embed iframe src URL. Leave empty to show the configurable map placeholder. */
  googleMapsEmbedUrl: string;
  /**
   * Optional form submission endpoint (e.g. Formspree, custom API, Web3Forms).
   * Leave empty to run the template's local validation + preview confirmation mode.
   */
  enquiryEndpointUrl: string;
  /** Editable workshop statistics placeholders */
  stats: {
    yearsExperience: string;
    motorsRepaired: string;
    satisfiedCustomers: string;
  };
  /** Workshop photography assets (stored locally in /public/images or external URLs) */
  images: {
    hero: string;
    about: string;
    serviceRewinding: string;
    serviceBearing: string;
    serviceMaintenance: string;
    servicePump: string;
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  // Replace "+910000000000" with the shop's real phone number when ready
  phoneHref: 'tel:+910000000000',
  phoneDisplay: {
    en: '[ADD PHONE NUMBER]',
    hi: '[फ़ोन नंबर जोड़ें]',
  },

  // Replace with digits only including country code (e.g. "919876543210")
  whatsappNumber: '',
  whatsappDisplay: {
    en: '[ADD WHATSAPP NUMBER]',
    hi: '[व्हाट्सएप नंबर जोड़ें]',
  },

  address: {
    en: '[ADD COMPLETE SHOP ADDRESS]',
    hi: '[दुकान का पूरा पता जोड़ें]',
  },

  workingHours: {
    en: '[ADD BUSINESS HOURS]',
    hi: '[कार्य समय जोड़ें]',
  },

  // Replace with actual Google Maps link when shop coordinates are confirmed
  googleMapsDirectionsUrl: 'https://maps.google.com/?q=Bhagat+Motor+Repairing+Shop',

  // Paste your Google Maps embed iframe URL here (e.g. "https://www.google.com/maps/embed?pb=...")
  googleMapsEmbedUrl: '',

  // Optional backend/webhook URL for form submissions
  enquiryEndpointUrl: '',

  // Editable placeholders — replace [XX]+ and [XXX]+ with verified numbers later
  stats: {
    yearsExperience: '[XX]+',
    motorsRepaired: '[XXX]+',
    satisfiedCustomers: '[XXX]+',
  },

  images: {
    hero: '/images/hero-motor-workshop.jpg',
    about: '/images/about-technician.jpg',
    serviceRewinding: '/images/service-rewinding.jpg',
    serviceBearing: '/images/service-bearing.jpg',
    serviceMaintenance: '/images/service-maintenance.jpg',
    servicePump: '/images/service-pump.jpg',
  },
};
