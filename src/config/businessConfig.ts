/**
 * Central editable configuration for Bhagat Motor Repairing Shop.
 * Update placeholder values here to customize contact details, stats,
 * images, WhatsApp/Phone links, Google Maps embed, and form backend.
 */

export interface BusinessConfig {
  brandName: string;
  contact: {
    /** Display text shown on screen (replace placeholder when ready) */
    phoneDisplay: string;
    /** Clean phone number with country code for tel: links (e.g., "+919876543210") */
    phoneDialer: string;
    /** Display text for WhatsApp */
    whatsappDisplay: string;
    /** Digits only with country code for wa.me links (e.g., "919876543210") */
    whatsappNumber: string;
    addressDisplay: {
      en: string;
      hi: string;
    };
    workingHoursDisplay: {
      en: string;
      hi: string;
    };
    /** Direct Google Maps link for "Get Directions" button */
    directionsUrl: string;
    /** Optional Google Maps iframe embed URL. Leave empty to show configurable placeholder. */
    googleMapsEmbedUrl: string;
  };
  stats: {
    yearsOfExperience: string;
    motorsRepaired: string;
    satisfiedCustomers: string;
  };
  enquiryForm: {
    /**
     * 'template' displays a clear confirmation noting template mode (no backend configured yet).
     * 'webhook' POSTs JSON to webhookUrl.
     */
    mode: 'template' | 'webhook';
    webhookUrl: string;
  };
  images: {
    hero: string;
    about: string;
    services: {
      rewinding: string;
      bearing: string;
      maintenance: string;
      pump: string;
    };
  };
}

export const businessConfig: BusinessConfig = {
  brandName: 'BHAGAT MOTOR REPAIRING SHOP',
  contact: {
    phoneDisplay: '[ADD PHONE NUMBER]',
    phoneDialer: '+910000000000',
    whatsappDisplay: '[ADD WHATSAPP NUMBER]',
    whatsappNumber: '910000000000',
    addressDisplay: {
      en: '[ADD COMPLETE SHOP ADDRESS]',
      hi: '[दुकान का पूरा पता यहाँ जोड़ें]',
    },
    workingHoursDisplay: {
      en: '[ADD BUSINESS HOURS]',
      hi: '[कार्य समय यहाँ जोड़ें]',
    },
    directionsUrl: 'https://maps.google.com/?q=Bhagat+Motor+Repairing+Shop',
    googleMapsEmbedUrl: '',
  },
  stats: {
    yearsOfExperience: '[XX]+',
    motorsRepaired: '[XXX]+',
    satisfiedCustomers: '[XXX]+',
  },
  enquiryForm: {
    mode: 'template',
    webhookUrl: '',
  },
  images: {
    hero: 'https://upload.wikimedia.org/wikipedia/commons/2/22/ElectricMotorsWorkshop.JPG',
    about:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Electrician_at_the_Eletrotecnica_Bene_workshop,_Sao_Paulo.jpg?width=1400',
    services: {
      rewinding: 'https://upload.wikimedia.org/wikipedia/commons/b/bb/Stator.JPG',
      bearing: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Ball_bearing.jpg',
      maintenance: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Stator_and_rotor_by_Zureks.JPG',
      pump: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Multistage_centrifugal_pump.jpg',
    },
  },
};
