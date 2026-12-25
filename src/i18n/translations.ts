export type Language = 'en' | 'hi';

export type ServiceId = 'rewinding' | 'bearing' | 'maintenance' | 'pump';

export interface ServiceTranslation {
  id: ServiceId;
  code: string;
  title: string;
  description: string;
  learnMore: string;
  imageAlt: string;
  details: {
    overview: string;
    scopeTitle: string;
    scopeItems: string[];
    applicationsTitle: string;
    applications: string;
    ctaLabel: string;
  };
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brandName: string;
    brandShort: string;
    home: string;
    about: string;
    services: string;
    contact: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    supportingHeadline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scrollLabel: string;
    imageAlt: string;
    industriesLabel: string;
    industries: string[];
  };
  about: {
    eyebrow: string;
    heading: string;
    description: string;
    highlights: {
      rewinding: string;
      bearing: string;
      maintenance: string;
      pump: string;
    };
    statement: string;
    statsNote: string;
    stats: {
      experienceLabel: string;
      motorsLabel: string;
      customersLabel: string;
    };
    imageAlt: string;
    workshopBadge: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: ServiceTranslation[];
    bottomCtaPrompt: string;
    bottomCtaButton: string;
    modalClose: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    infoCardTitle: string;
    labels: {
      businessName: string;
      phone: string;
      whatsapp: string;
      address: string;
      workingHours: string;
    };
    businessNameValue: string;
    buttons: {
      callNow: string;
      whatsappUs: string;
      getDirections: string;
    };
    form: {
      title: string;
      subtitle: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      mobileLabel: string;
      mobilePlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      serviceOptions: {
        rewinding: string;
        bearing: string;
        maintenance: string;
        pump: string;
        other: string;
      };
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittingButton: string;
      validation: {
        nameRequired: string;
        mobileRequired: string;
        mobileInvalid: string;
        serviceRequired: string;
        messageRequired: string;
      };
      status: {
        templateSuccessTitle: string;
        templateSuccessBody: string;
        webhookSuccessTitle: string;
        webhookSuccessBody: string;
        errorTitle: string;
        errorBody: string;
        sendViaWhatsapp: string;
        resetForm: string;
      };
    };
    map: {
      title: string;
      placeholderHeading: string;
      placeholderDescription: string;
      iframeTitle: string;
    };
  };
  footer: {
    brandName: string;
    description: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    phoneLabel: string;
    addressLabel: string;
    whatsappCta: string;
    copyright: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    meta: {
      title: 'Bhagat Motor Repairing Shop | Electric Motor Rewinding, Bearing & Pump Repair',
      description:
        'Bhagat Motor Repairing Shop — Trusted industrial workshop for electric motor rewinding, bearing repair & replacement, preventive motor maintenance, and water pump repair.',
    },
    nav: {
      brandName: 'BHAGAT MOTOR REPAIRING SHOP',
      brandShort: 'BHAGAT MOTOR',
      home: 'Home',
      about: 'About Us',
      services: 'Our Services',
      contact: 'Contact Us',
      languageLabel: 'Switch language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'EXPERT MOTOR REPAIR & MAINTENANCE SOLUTIONS',
      heading: 'BHAGAT MOTOR REPAIRING SHOP',
      supportingHeadline: 'Powering Your Machines. Restoring Your Performance.',
      description:
        'Your trusted destination for electric motor rewinding, bearing repair, motor maintenance and pump repairing. Delivering reliable repair solutions to keep your machines running smoothly.',
      primaryCta: 'CALL NOW',
      secondaryCta: 'EXPLORE SERVICES',
      scrollLabel: 'Scroll to explore',
      imageAlt: 'Industrial electric motors inside a motor repairing workshop',
      industriesLabel: 'Serving',
      industries: ['Rice Mills', 'Factories & Workshops', 'Agriculture Pumps', 'Local Businesses'],
    },
    about: {
      eyebrow: 'ABOUT OUR WORKSHOP',
      heading: 'EXPERIENCE THAT KEEPS INDUSTRIES RUNNING',
      description:
        'At Bhagat Motor Repairing Shop, we focus on providing dependable motor repair and maintenance solutions. From motor rewinding to mechanical repairs, our goal is to restore equipment performance and help customers reduce unexpected downtime.',
      highlights: {
        rewinding: 'Motor Rewinding Expertise',
        bearing: 'Bearing Repair & Replacement',
        maintenance: 'Preventive Motor Maintenance',
        pump: 'Pump Repair & Servicing',
      },
      statement: 'Reliable Work. Quality Service. Customer Satisfaction.',
      statsNote: '* Placeholder figures — update with verified shop numbers in config',
      stats: {
        experienceLabel: 'Years of Experience',
        motorsLabel: 'Motors Repaired',
        customersLabel: 'Satisfied Customers',
      },
      imageAlt: 'Technician inspecting and repairing an industrial electric motor in a workshop',
      workshopBadge: 'Industrial Motor & Pump Workshop',
    },
    services: {
      eyebrow: 'WHAT WE DO',
      heading: 'OUR SERVICES',
      subtitle: 'Complete Motor Repairing & Maintenance Solutions',
      items: [
        {
          id: 'rewinding',
          code: 'SERVICE 01',
          title: 'MOTOR REWINDING',
          description:
            'Professional electric motor rewinding services to restore motor efficiency and reliable performance. Suitable for damaged or burnt motor windings.',
          learnMore: 'Learn More',
          imageAlt: 'Copper winding coils inside an industrial electric motor stator',
          details: {
            overview:
              'Complete stator and rotor coil rewinding using quality insulated copper winding wire, varnishing, and insulation testing to bring burnt or weakened motors back to reliable operation.',
            scopeTitle: 'Key Work Included',
            scopeItems: [
              'Burnt coil stripping and stator slot cleaning',
              'Precision copper coil winding and slot insulation',
              'Varnish impregnation and thermal drying',
              'Continuity, insulation resistance, and no-load testing',
            ],
            applicationsTitle: 'Common Equipment',
            applications: 'Single-phase & three-phase induction motors, rice mill drive motors, and workshop machinery motors.',
            ctaLabel: 'Enquire About Motor Rewinding',
          },
        },
        {
          id: 'bearing',
          code: 'SERVICE 02',
          title: 'BEARING REPAIR & REPLACEMENT',
          description:
            'Inspection, repair and replacement of worn-out motor bearings to reduce vibration, friction and mechanical damage.',
          learnMore: 'Learn More',
          imageAlt: 'Close-up of a precision industrial steel ball bearing',
          details: {
            overview:
              'Noisy, overheated, or seized bearings can damage motor shafts and stator cores. We inspect bearing housings, pull worn bearings safely, and fit proper replacements.',
            scopeTitle: 'Key Work Included',
            scopeItems: [
              'Noise, play, and vibration inspection',
              'Safe removal of worn or seized bearings',
              'Shaft journal & end-shield housing inspection',
              'Proper fitting and lubrication of replacement bearings',
            ],
            applicationsTitle: 'Common Equipment',
            applications: 'Industrial motors, blowers, flour & rice mill shafts, and heavy-duty belt-driven units.',
            ctaLabel: 'Enquire About Bearing Service',
          },
        },
        {
          id: 'maintenance',
          code: 'SERVICE 03',
          title: 'MOTOR MAINTENANCE',
          description:
            'Regular inspection, servicing and maintenance to improve motor performance, prevent unexpected breakdowns and extend equipment life.',
          learnMore: 'Learn More',
          imageAlt: 'Disassembled three-phase industrial induction motor stator and rotor for maintenance',
          details: {
            overview:
              'Scheduled workshop servicing helps factories, mills, and farms avoid costly mid-season breakdowns by catching insulation wear, loose connections, and dust buildup early.',
            scopeTitle: 'Key Work Included',
            scopeItems: [
              'Internal cleaning of dust, husk, and oil residue',
              'Terminal block, cooling fan, and cover inspection',
              'Insulation and current draw check',
              'Routine greasing and mechanical alignment checks',
            ],
            applicationsTitle: 'Ideal For',
            applications: 'Rice mills, seasonal agricultural setups, processing units, and continuous-duty workshops.',
            ctaLabel: 'Enquire About Maintenance',
          },
        },
        {
          id: 'pump',
          code: 'SERVICE 04',
          title: 'PUMP REPAIR',
          description:
            'Repair and servicing of water pumps and industrial pumping equipment to maintain dependable operation and performance.',
          learnMore: 'Learn More',
          imageAlt: 'Industrial multistage centrifugal water pump assembly',
          details: {
            overview:
              'Comprehensive mechanical and electrical servicing for agricultural, domestic, and industrial water pumps to restore flow rate, sealing, and motor reliability.',
            scopeTitle: 'Key Work Included',
            scopeItems: [
              'Mechanical seal, impeller, and bush inspection',
              'Pump shaft check and bearing replacement',
              'Motor winding check and rewinding if required',
              'Assembly testing for smooth water delivery',
            ],
            applicationsTitle: 'Common Equipment',
            applications: 'Centrifugal pumps, monoblock water pumps, agricultural irrigation pumps, and industrial transfer pumps.',
            ctaLabel: 'Enquire About Pump Repair',
          },
        },
      ],
      bottomCtaPrompt: 'Need Professional Motor Repair Services?',
      bottomCtaButton: 'CONTACT US TODAY',
      modalClose: 'Close',
    },
    contact: {
      eyebrow: 'GET IN TOUCH',
      heading: "LET'S GET YOUR MACHINES RUNNING AGAIN",
      subtitle:
        'Have a motor or pump that needs attention? Get in touch with us for repair and maintenance enquiries.',
      infoCardTitle: 'Workshop Contact Details',
      labels: {
        businessName: 'Business Name',
        phone: 'Phone',
        whatsapp: 'WhatsApp',
        address: 'Address',
        workingHours: 'Working Hours',
      },
      businessNameValue: 'Bhagat Motor Repairing Shop',
      buttons: {
        callNow: 'Call Now',
        whatsappUs: 'WhatsApp Us',
        getDirections: 'Get Directions',
      },
      form: {
        title: 'Send a Repair Enquiry',
        subtitle: 'Share your motor or pump issue and our workshop team will review your request.',
        fullNameLabel: 'Full Name',
        fullNamePlaceholder: 'Enter your full name',
        mobileLabel: 'Mobile Number',
        mobilePlaceholder: 'Enter 10-digit mobile number',
        serviceLabel: 'Service Required',
        servicePlaceholder: 'Select a service',
        serviceOptions: {
          rewinding: 'Motor Rewinding',
          bearing: 'Bearing Repair & Replacement',
          maintenance: 'Motor Maintenance',
          pump: 'Pump Repair',
          other: 'Other / General Enquiry',
        },
        messageLabel: 'Message / Describe Your Problem',
        messagePlaceholder:
          'Mention motor HP, phase (single/three-phase), pump type, or issue such as burnt winding, noise, or overheating...',
        submitButton: 'SEND ENQUIRY',
        submittingButton: 'VALIDATING...',
        validation: {
          nameRequired: 'Please enter your full name.',
          mobileRequired: 'Please enter your mobile number.',
          mobileInvalid: 'Please enter a valid 10 to 15 digit mobile number.',
          serviceRequired: 'Please select the service you need.',
          messageRequired: 'Please describe the problem in at least a few words.',
        },
        status: {
          templateSuccessTitle: 'Enquiry Validated (Template Preview)',
          templateSuccessBody:
            'Your enquiry details are ready. Because this website is currently running as an initial template without a backend server, no message was automatically transmitted. You can send these details directly via WhatsApp or configure a form endpoint later.',
          webhookSuccessTitle: 'Enquiry Sent Successfully',
          webhookSuccessBody: 'Thank you for contacting Bhagat Motor Repairing Shop. We will get back to you shortly.',
          errorTitle: 'Could Not Submit Enquiry',
          errorBody: 'Something went wrong while sending your enquiry. Please call us or try WhatsApp instead.',
          sendViaWhatsapp: 'Send Details on WhatsApp',
          resetForm: 'Submit Another Enquiry',
        },
      },
      map: {
        title: 'Workshop Location Map',
        placeholderHeading: 'Google Maps Embed Placeholder',
        placeholderDescription:
          'Add your shop’s Google Maps embed URL in businessConfig.ts to display an interactive location map here.',
        iframeTitle: 'Bhagat Motor Repairing Shop Location Map',
      },
    },
    footer: {
      brandName: 'BHAGAT MOTOR REPAIRING SHOP',
      description:
        'Dedicated industrial workshop for electric motor rewinding, bearing replacement, preventive maintenance, and pump repair for mills, factories, farms, and local businesses.',
      quickLinksTitle: 'Quick Links',
      servicesTitle: 'Our Services',
      contactTitle: 'Workshop Contact',
      phoneLabel: 'Phone',
      addressLabel: 'Address',
      whatsappCta: 'Chat on WhatsApp',
      copyright: '© 2026 Bhagat Motor Repairing Shop. All Rights Reserved.',
    },
  },
  hi: {
    meta: {
      title: 'भगत मोटर रिपेयरिंग शॉप | इलेक्ट्रिक मोटर रिवाइंडिंग, बेयरिंग और पंप रिपेयर',
      description:
        'भगत मोटर रिपेयरिंग शॉप — इलेक्ट्रिक मोटर रिवाइंडिंग, बेयरिंग रिपेयर एवं बदलाव, मोटर मेंटेनेंस और वाटर पंप रिपेयरिंग के लिए विश्वसनीय वर्कशॉप।',
    },
    nav: {
      brandName: 'भगत मोटर रिपेयरिंग शॉप',
      brandShort: 'भगत मोटर',
      home: 'होम',
      about: 'हमारे बारे में',
      services: 'हमारी सेवाएं',
      contact: 'संपर्क करें',
      languageLabel: 'भाषा बदलें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
    },
    hero: {
      eyebrow: 'विशेषज्ञ मोटर रिपेयर एवं मेंटेनेंस समाधान',
      heading: 'भगत मोटर रिपेयरिंग शॉप',
      supportingHeadline: 'आपकी मशीनों को दें नई ताकत, और कार्यक्षमता को करें बहाल।',
      description:
        'इलेक्ट्रिक मोटर रिवाइंडिंग, बेयरिंग रिपेयर, मोटर मेंटेनेंस और पंप रिपेयरिंग के लिए आपका भरोसेमंद केंद्र। आपकी मशीनें बिना रुकावट सुचारू रूप से चलती रहें, इसके लिए विश्वसनीय रिपेयर सेवाएं।',
      primaryCta: 'अभी कॉल करें',
      secondaryCta: 'सेवाएं देखें',
      scrollLabel: 'नीचे स्क्रॉल करें',
      imageAlt: 'मोटर रिपेयरिंग वर्कशॉप में रखी औद्योगिक इलेक्ट्रिक मोटरें',
      industriesLabel: 'हमारी सेवाएं इनके लिए',
      industries: ['राइस मिल', 'फैक्ट्री व वर्कशॉप', 'कृषि पंप', 'स्थानीय व्यवसाय'],
    },
    about: {
      eyebrow: 'हमारे वर्कशॉप के बारे में',
      heading: 'अनुभव जो उद्योगों को निरंतर चलाता है',
      description:
        'भगत मोटर रिपेयरिंग शॉप में हमारा मुख्य लक्ष्य भरोसेमंद मोटर रिपेयर और मेंटेनेंस सेवाएं देना है। मोटर रिवाइंडिंग से लेकर यांत्रिक मरम्मत तक, हम मशीनों की कार्यक्षमता को बहाल करने और अनावश्यक रुकावट (डाउनटाइम) को कम करने के लिए काम करते हैं।',
      highlights: {
        rewinding: 'मोटर रिवाइंडिंग विशेषज्ञता',
        bearing: 'बेयरिंग रिपेयर एवं बदलाव',
        maintenance: 'नियमित मोटर मेंटेनेंस',
        pump: 'पंप रिपेयर एवं सर्विसिंग',
      },
      statement: 'विश्वसनीय काम। गुणवत्तापूर्ण सेवा। ग्राहक संतुष्टि।',
      statsNote: '* टेम्पलेट के सांकेतिक आंकड़े — वास्तविक जानकारी कॉन्फ़िग में अपडेट करें',
      stats: {
        experienceLabel: 'वर्षों का अनुभव',
        motorsLabel: 'मोटरों की मरम्मत',
        customersLabel: 'संतुष्ट ग्राहक',
      },
      imageAlt: 'वर्कशॉप में औद्योगिक इलेक्ट्रिक मोटर की जांच और मरम्मत करते तकनीशियन',
      workshopBadge: 'इंडस्ट्रियल मोटर एवं पंप वर्कशॉप',
    },
    services: {
      eyebrow: 'हमारी कार्यप्रणाली',
      heading: 'हमारी सेवाएं',
      subtitle: 'मोटर रिपेयरिंग एवं मेंटेनेंस के संपूर्ण समाधान',
      items: [
        {
          id: 'rewinding',
          code: 'सेवा 01',
          title: 'मोटर रिवाइंडिंग',
          description:
            'मोटर की क्षमता और विश्वसनीय कार्यप्रणाली को पुनः बहाल करने के लिए प्रोफेशनल इलेक्ट्रिक मोटर रिवाइंडिंग सेवा। जली या खराब वाइंडिंग वाली मोटरों के लिए उपयुक्त।',
          learnMore: 'विस्तार से देखें',
          imageAlt: 'औद्योगिक इलेक्ट्रिक मोटर स्टेटर के अंदर तांबे की वाइंडिंग कॉइल',
          details: {
            overview:
              'जली या कमजोर हो चुकी मोटरों को फिर से मजबूत व टिकाऊ बनाने के लिए उच्च गुणवत्ता वाले तांबे के तार से स्टेटर/रोटर वाइंडिंग, वार्निशिंग और इंसुलेशन जांच की जाती है।',
            scopeTitle: 'मुख्य कार्य',
            scopeItems: [
              'जली हुई कॉइल निकालना और स्टेटर स्लॉट की सफाई',
              'सटीक कॉपर कॉइल वाइंडिंग और स्लॉट इंसुलेशन',
              'वार्निश ट्रीटमेंट और थर्मल सुखाई',
              'कंटिन्यूटी, इंसुलेशन और नो-लोड टेस्टिंग',
            ],
            applicationsTitle: 'उपयुक्त मशीनें',
            applications: 'सिंगल-फेज व थ्री-फेज इंडक्शन मोटरें, राइस मिल मोटरें और वर्कशॉप मशीनें।',
            ctaLabel: 'मोटर रिवाइंडिंग के लिए पूछताछ करें',
          },
        },
        {
          id: 'bearing',
          code: 'सेवा 02',
          title: 'बेयरिंग रिपेयर एवं बदलाव',
          description:
            'कंपन (वाइब्रेशन), घर्षण और यांत्रिक नुकसान को कम करने के लिए घिसे हुए मोटर बेयरिंग की जांच, मरम्मत और बदलाव।',
          learnMore: 'विस्तार से देखें',
          imageAlt: 'औद्योगिक स्टील बॉल बेयरिंग का क्लोज-अप दृश्य',
          details: {
            overview:
              'खराब या जाम बेयरिंग मोटर के शाफ्ट और स्टेटर को नुकसान पहुंचा सकते हैं। हम बेयरिंग हाउसिंग की जांच करके सुरक्षित तरीके से पुराने बेयरिंग निकालते हैं और सही बेयरिंग लगाते हैं।',
            scopeTitle: 'मुख्य कार्य',
            scopeItems: [
              'आवाज, प्ले और वाइब्रेशन की जांच',
              'घिसे या जाम बेयरिंग को सुरक्षित निकालना',
              'शाफ्ट और एंड-कवर हाउसिंग की जांच',
              'नए बेयरिंग की सही फिटिंग और ग्रीसिंग',
            ],
            applicationsTitle: 'उपयुक्त मशीनें',
            applications: 'इंडस्ट्रियल मोटरें, ब्लोअर, आटा व राइस मिल शाफ्ट और बेल्ट-ड्रिवन मशीनें।',
            ctaLabel: 'बेयरिंग सेवा के लिए पूछताछ करें',
          },
        },
        {
          id: 'maintenance',
          code: 'सेवा 03',
          title: 'मोटर मेंटेनेंस',
          description:
            'मोटर के बेहतर प्रदर्शन, अचानक खराबी से बचाव और मशीन की उम्र बढ़ाने के लिए नियमित जांच, सर्विसिंग और मेंटेनेंस।',
          learnMore: 'विस्तार से देखें',
          imageAlt: 'मेंटेनेंस के लिए खोली गई थ्री-फेज इंडक्शन मोटर का स्टेटर और रोटर',
          details: {
            overview:
              'नियमित सर्विसिंग से मिल, फैक्ट्री और कृषि कार्य में अचानक आने वाली खराबी से बचा जा सकता है। हम समय रहते इंसुलेशन, कनेक्शन और धूल-मिट्टी की जांच करते हैं।',
            scopeTitle: 'मुख्य कार्य',
            scopeItems: [
              'धूल, भूसी और तेल की अंदरूनी सफाई',
              'टर्मिनल बॉक्स, कूलिंग फैन और कवर की जांच',
              'इंसुलेशन और करंट खपत की जांच',
              'नियमित ग्रीसिंग और अलाइनमेंट जांच',
            ],
            applicationsTitle: 'इनके लिए उपयुक्त',
            applications: 'राइस मिल, कृषि सीजन की मशीनें, प्रोसेसिंग यूनिट और लगातार चलने वाले कारखाने।',
            ctaLabel: 'मेंटेनेंस के लिए पूछताछ करें',
          },
        },
        {
          id: 'pump',
          code: 'सेवा 04',
          title: 'पंप रिपेयर',
          description:
            'भरोसेमंद संचालन और लगातार कार्यक्षमता बनाए रखने के लिए वाटर पंप और औद्योगिक पंपिंग उपकरणों की मरम्मत एवं सर्विसिंग।',
          learnMore: 'विस्तार से देखें',
          imageAlt: 'औद्योगिक मल्टीस्टेज सेंट्रीफ्यूगल वाटर पंप',
          details: {
            overview:
              'कृषि, घरेलू और औद्योगिक वाटर पंपों में पानी का प्रेशर, सील और मोटर की विश्वसनीयता वापस लाने के लिए संपूर्ण यांत्रिक व इलेक्ट्रिकल रिपेयर सेवा।',
            scopeTitle: 'मुख्य कार्य',
            scopeItems: [
              'मैकेनिकल सील, इम्पेलर और बुश की जांच',
              'पंप शाफ्ट जांच और बेयरिंग बदलाव',
              'मोटर वाइंडिंग जांच और आवश्यकतानुसार रिवाइंडिंग',
              'पंप असेंबली और पानी के बहाव की जांच',
            ],
            applicationsTitle: 'उपयुक्त उपकरण',
            applications: 'सेंट्रीफ्यूगल पंप, मोनोब्लॉक पंप, सिंचाई पंप और औद्योगिक वाटर पंप।',
            ctaLabel: 'पंप रिपेयर के लिए पूछताछ करें',
          },
        },
      ],
      bottomCtaPrompt: 'क्या आपको प्रोफेशनल मोटर रिपेयर सेवा की आवश्यकता है?',
      bottomCtaButton: 'आज ही संपर्क करें',
      modalClose: 'बंद करें',
    },
    contact: {
      eyebrow: 'संपर्क सूत्र',
      heading: 'आइए आपकी मशीनों को फिर से चालू करें',
      subtitle:
        'क्या आपकी किसी मोटर या पंप को मरम्मत की जरूरत है? रिपेयर और मेंटेनेंस से जुड़ी जानकारी के लिए हमसे संपर्क करें।',
      infoCardTitle: 'वर्कशॉप संपर्क विवरण',
      labels: {
        businessName: 'दुकान का नाम',
        phone: 'फ़ोन नंबर',
        whatsapp: 'व्हाट्सऐप',
        address: 'पता',
        workingHours: 'कार्य समय',
      },
      businessNameValue: 'भगत मोटर रिपेयरिंग शॉप',
      buttons: {
        callNow: 'अभी कॉल करें',
        whatsappUs: 'व्हाट्सऐप करें',
        getDirections: 'दिशा-निर्देश देखें',
      },
      form: {
        title: 'रिपेयर पूछताछ भेजें',
        subtitle: 'अपनी मोटर या पंप की समस्या बताएं, हमारी वर्कशॉप टीम आपसे संपर्क करेगी।',
        fullNameLabel: 'पूरा नाम',
        fullNamePlaceholder: 'अपना पूरा नाम लिखें',
        mobileLabel: 'मोबाइल नंबर',
        mobilePlaceholder: '10 अंकों का मोबाइल नंबर लिखें',
        serviceLabel: 'आवश्यक सेवा',
        servicePlaceholder: 'सेवा चुनें',
        serviceOptions: {
          rewinding: 'मोटर रिवाइंडिंग',
          bearing: 'बेयरिंग रिपेयर एवं बदलाव',
          maintenance: 'मोटर मेंटेनेंस',
          pump: 'पंप रिपेयर',
          other: 'अन्य / सामान्य पूछताछ',
        },
        messageLabel: 'संदेश / समस्या का विवरण',
        messagePlaceholder:
          'मोटर की HP, फेज (सिंगल/थ्री-फेज), पंप का प्रकार या समस्या (जैसे वाइंडिंग जलना, आवाज आना, गरम होना) लिखें...',
        submitButton: 'पूछताछ भेजें',
        submittingButton: 'जांच हो रही है...',
        validation: {
          nameRequired: 'कृपया अपना पूरा नाम दर्ज करें।',
          mobileRequired: 'कृपया अपना मोबाइल नंबर दर्ज करें।',
          mobileInvalid: 'कृपया 10 से 15 अंकों का सही मोबाइल नंबर दर्ज करें।',
          serviceRequired: 'कृपया आवश्यक सेवा का चयन करें।',
          messageRequired: 'कृपया अपनी समस्या का थोड़ा विवरण लिखें।',
        },
        status: {
          templateSuccessTitle: 'पूछताछ सत्यापित (टेम्पलेट प्रीव्यू)',
          templateSuccessBody:
            'आपकी जानकारी तैयार है। चूंकि यह वेबसाइट अभी बिना बैकएंड सर्वर के शुरुआती टेम्पलेट के रूप में चल रही है, इसलिए संदेश स्वतः नहीं भेजा गया है। आप इसे सीधे व्हाट्सऐप पर भेज सकते हैं या बाद में फॉर्म एंडपॉइंट जोड़ सकते हैं।',
          webhookSuccessTitle: 'पूछताछ सफलतापूर्वक भेजी गई',
          webhookSuccessBody: 'भगत मोटर रिपेयरिंग शॉप से संपर्क करने के लिए धन्यवाद। हम शीघ्र ही आपसे संपर्क करेंगे।',
          errorTitle: 'पूछताछ भेजी नहीं जा सकी',
          errorBody: 'संदेश भेजने में तकनीकी समस्या आई। कृपया सीधे कॉल करें या व्हाट्सऐप का उपयोग करें।',
          sendViaWhatsapp: 'व्हाट्सऐप पर विवरण भेजें',
          resetForm: 'नई पूछताछ लिखें',
        },
      },
      map: {
        title: 'वर्कशॉप लोकेशन मैप',
        placeholderHeading: 'गूगल मैप्स एम्बेड प्लेसहोल्डर',
        placeholderDescription:
          'यहाँ इंटरैक्टिव लोकेशन मैप दिखाने के लिए businessConfig.ts में अपनी दुकान का Google Maps Embed URL जोड़ें।',
        iframeTitle: 'भगत मोटर रिपेयरिंग शॉप लोकेशन मैप',
      },
    },
    footer: {
      brandName: 'भगत मोटर रिपेयरिंग शॉप',
      description:
        'राइस मिल, फैक्ट्री, कृषि पंप और स्थानीय व्यवसायों के लिए इलेक्ट्रिक मोटर रिवाइंडिंग, बेयरिंग बदलाव, नियमित मेंटेनेंस और पंप रिपेयर का विश्वसनीय वर्कशॉप।',
      quickLinksTitle: 'त्वरित लिंक',
      servicesTitle: 'हमारी सेवाएं',
      contactTitle: 'वर्कशॉप संपर्क',
      phoneLabel: 'फ़ोन',
      addressLabel: 'पता',
      whatsappCta: 'व्हाट्सऐप पर बात करें',
      copyright: '© 2026 भगत मोटर रिपेयरिंग शॉप। सर्वाधिकार सुरक्षित।',
    },
  },
};
