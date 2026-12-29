export const THEME_PRESETS = [
  {
    id: 'champagne-rosewood',
    name: { en: 'Champagne & Rosewood', hi: 'शैम्पेन और रोज़वुड' },
    primary: '#b45309',
    secondary: '#9f1239',
  },
  {
    id: 'royal-indigo',
    name: { en: 'Royal Indigo & Gold', hi: 'रॉयल इंडिगो और गोल्ड' },
    primary: '#1e3a8a',
    secondary: '#b45309',
  },
  {
    id: 'emerald-silk',
    name: { en: 'Emerald Silk', hi: 'पन्ना रेशम' },
    primary: '#065f46',
    secondary: '#b45309',
  },
  {
    id: 'midnight-noir',
    name: { en: 'Midnight Noir & Ivory', hi: 'मिडनाइट नोयर और आइवरी' },
    primary: '#292524',
    secondary: '#9f1239',
  },
  {
    id: 'terracotta-sand',
    name: { en: 'Terracotta & Sand', hi: 'टेराकोटा और रेत' },
    primary: '#c2410c',
    secondary: '#78350f',
  },
];

export const DEFAULT_STORE_SETTINGS = {
  brand: {
    name: 'Noor & Loom',
    suffix: 'Atelier',
    subtag: {
      en: 'Couture & Heritage Boutique',
      hi: 'कुट्योर और हेरिटेज बुटीक',
    },
    logoUrl: '',
  },
  theme: {
    presetId: 'champagne-rosewood',
    primaryColor: '#b45309',
    secondaryColor: '#9f1239',
  },
  sizeLibrary: {
    alphaSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    numericSizes: ['18', '20', '22', '24', '26', '28', '30', '32', '34', '36', '38', '40'],
    customSizes: ['Free Size', 'One Size', 'Custom', 'Custom Fit', 'Custom Blouse'],
  },
  heroOverrides: {
    badge: {
      en: 'Autumn / Festive Couture Edit ’26',
      hi: 'शरद / उत्सव कुट्योर संग्रह ’26',
    },
    headlineLine1: {
      en: 'Crafted Style,',
      hi: 'शिल्पबद्ध शैली,',
    },
    headlineLine2: {
      en: 'Timeless Elegance',
      hi: 'शाश्वत भव्यता',
    },
    subtitle: {
      en: 'An intimate fashion house celebrating pure handloom silks, bespoke tailored silhouettes, and artisanal Indian craftsmanship curated for modern wardrobes.',
      hi: 'शुद्ध हैंडलूम रेशम, बेस्पोक टेलर्ड सिल्हूट और पारंपरिक भारतीय कारीगरी का उत्सव मनाने वाला एक विशिष्ट फैशन बुटीक।',
    },
    heroImage: '',
    heroDetailImage: '',
  },
  aboutOverrides: {
    title: {
      en: 'Where Heritage Looms Meet Contemporary Tailoring',
      hi: 'जहाँ पारंपरिक करघे और आधुनिक सिलाई का संगम होता है',
    },
    lead: {
      en: 'Every garment at Noor & Loom is cut in small batches from certified natural textiles—pure tussar, Chanderi silk, organic khadi linen, and hand-loomed wool.',
      hi: 'नूर एंड लूम का प्रत्येक परिधान प्रमाणित प्राकृतिक वस्त्रों—शुद्ध टसर, चंदेरी सिल्क, ऑर्गेनिक खादी लिनन और हैंडलूम ऊन से सीमित बैच में तैयार किया जाता है।',
    },
    body: {
      en: 'Our in-house master tailors and personal stylists work with you from fabric selection to final hem—offering private bridal consultations, bespoke men’s bandhgalas, and effortless alterations.',
      hi: 'हमारे इन-हाउस मास्टर दर्जी और पर्सनल स्टाइलिस्ट फैब्रिक चयन से लेकर अंतिम फिटिंग तक आपके साथ काम करते हैं—निजी ब्राइडल परामर्श, बेस्पोक बंदगला और सटीक अल्टरेशन सहित।',
    },
    mission: {
      en: 'To preserve artisanal Indian weaves through timeless, wearable silhouettes designed to outlast fleeting trends.',
      hi: 'अल्पकालिक ट्रेंड्स से परे, कालातीत और पहनने योग्य परिधानों के माध्यम से भारतीय बुनाई कला को संजोना।',
    },
    vision: {
      en: 'To become your most trusted wardrobe atelier—combining heritage craft, transparent fabrics, and personal concierge styling.',
      hi: 'परंपरागत शिल्प, पारदर्शी वस्त्र गुणवत्ता और व्यक्तिगत स्टाइलिस्ट सेवा के साथ आपका सबसे विश्वसनीय बुटीक बनना।',
    },
    aboutImage: '',
  },
  contact: {
    phoneDisplay: '+91 98290 45120',
    phoneHref: 'tel:+919829045120',
    whatsappNumber: '919829045120',
    email: 'atelier@noorandloom.in',
    address: {
      en: '14 Heritage Courtyard, C-Scheme, Jaipur, Rajasthan 302001',
      hi: '14 हेरिटेज कोर्टयार्ड, सी-स्कीम, जयपुर, राजस्थान 302001',
    },
    hours: {
      en: 'Tue – Sun: 11:00 AM – 8:30 PM (Monday by Appointment)',
      hi: 'मंगलवार – रविवार: सुबह 11:00 – रात 8:30 (सोमवार केवल अपॉइंटमेंट)',
    },
    mapLinkUrl: 'https://maps.google.com/?q=C-Scheme+Jaipur+Rajasthan',
    mapEmbedQuery: 'C-Scheme, Jaipur, Rajasthan',
    mapLatitude: '',
    mapLongitude: '',
    mapZoom: 15,
    instagramUrl: 'https://instagram.com',
    facebookUrl: 'https://facebook.com',
    footerDescription: {
      en: 'An editorial clothing store & bespoke fashion boutique dedicated to pure handwoven textiles, tailored silhouettes, and attentive personal styling.',
      hi: 'शुद्ध हस्तनिर्मित वस्त्रों, सटीक टेलरिंग और व्यक्तिगत स्टाइलिंग के लिए समर्पित एक आधुनिक फैशन बुटीक।',
    },
  },
  marqueeItems: [
    { en: 'Festive Couture ’26 Drop', hi: 'उत्सव कुट्योर ’26 नया संग्रह' },
    { en: '100% Pure Chanderi & Tussar Silks', hi: '100% शुद्ध चंदेरी और टसर सिल्क' },
    { en: 'Complimentary Bespoke Alterations', hi: 'निःशुल्क बेस्पोक फिटिंग और अल्टरेशन' },
    { en: 'Private Bridal & Groom Appointments', hi: 'निजी ब्राइडल और ग्रूम अपॉइंटमेंट' },
    { en: 'Personal WhatsApp Stylist Assistance', hi: 'व्हाट्सएप पर व्यक्तिगत स्टाइलिस्ट सहायता' },
    { en: 'Pan-India Insured Express Dispatch', hi: 'संपूर्ण भारत में सुरक्षित एक्सप्रेस डिलीवरी' },
  ],
  offers: {
    mainOffer: {
      badge: { en: 'Private Festive Showcase', hi: 'विशेष उत्सव प्रदर्शनी' },
      title: {
        en: 'Complimentary Custom Fitting on Festive & Bridal Ensembles',
        hi: 'उत्सव और ब्राइडल परिधानों पर निःशुल्क कस्टम फिटिंग',
      },
      description: {
        en: 'Reserve a private styling session in-store or over WhatsApp video to curate coordinated wedding trousseaus, custom-monogrammed menswear, and heirloom sarees with bespoke tailoring included.',
        hi: 'शादी के ट्रूसो, कस्टम-मोनोग्राम मेन्सवेयर और हेरिटेज साड़ियों के लिए बुटीक में या व्हाट्सएप वीडियो पर निजी स्टाइलिंग सत्र बुक करें—बेस्पोक टेलरिंग के साथ।',
      },
      ctaText: { en: 'Book Styling on WhatsApp', hi: 'व्हाट्सएप पर स्टाइलिंग बुक करें' },
      whatsappPrompt: {
        en: 'Hello Noor & Loom, I would like to book a complimentary festive/bridal styling & custom fitting session.',
        hi: 'नमस्ते नूर एंड लूम, मैं उत्सव/ब्राइडल स्टाइलिंग और कस्टम फिटिंग सत्र बुक करना चाहता/चाहती हूँ।',
      },
    },
    promoCards: [
      {
        id: 'promo-trousseau',
        tag: { en: 'Wedding Edit', hi: 'विवाह विशेष' },
        title: { en: 'Bridal & Family Trousseau Styling', hi: 'ब्राइडल और पारिवारिक ट्रूसो स्टाइलिंग' },
        description: {
          en: 'Coordinated color palettes across sarees, lehengas, and hand-tailored sherwanis with priority atelier delivery.',
          hi: 'साड़ियों, लहंगों और हस्तनिर्मित शेरवानी के लिए समन्वित रंग पैलेट और प्राथमिकता डिलीवरी।',
        },
        ctaText: { en: 'Enquire Trousseau', hi: 'ट्रूसो पूछताछ' },
      },
      {
        id: 'promo-handloom',
        tag: { en: 'Pure Weaves', hi: 'शुद्ध बुनाई' },
        title: { en: 'Handloom Silk & Linen Capsule', hi: 'हैंडलूम सिल्क और लिनन कैप्सूल' },
        description: {
          en: 'Breathable Mulberry silk, Chanderi tissue, and artisanal khadi pieces crafted for effortless day-to-evening transitions.',
          hi: 'दिन से शाम तक के अवसरों के लिए मुलायम मलबरी सिल्क, चंदेरी टिश्यू और खादी परिधान।',
        },
        ctaText: { en: 'View Capsule on WhatsApp', hi: 'व्हाट्सएप पर देखें' },
      },
      {
        id: 'promo-tailoring',
        tag: { en: 'Bespoke Studio', hi: 'बेस्पोक स्टूडियो' },
        title: { en: 'Made-to-Measure Menswear', hi: 'मेड-टू-मेज़र मेन्सवेयर' },
        description: {
          en: 'Sharp Bandhgalas, Nehru jackets, and pleated wool-silk trousers tailored to your exact posture and measurements.',
          hi: 'आपकी सटीक माप के अनुसार सिल्क बंदगला, नेहरू जैकेट और प्लीटेड ट्राउज़र की सिलाई।',
        },
        ctaText: { en: 'Schedule Measurement', hi: 'माप शेड्यूल करें' },
      },
    ],
  },
};

export function buildWhatsAppUrl(whatsappNumber, message) {
  const digits = String(whatsappNumber || '919829045120').replace(/\D/g, '');
  const text = encodeURIComponent(message || 'Hello Noor & Loom Atelier, I would like styling assistance.');
  return `https://wa.me/${digits}?text=${text}`;
}

export function parseGoogleMapsInput(raw) {
  const value = String(raw || '').trim();
  if (!value) return null;

  // Extract src="..." if an <iframe> snippet was pasted
  let target = value;
  const srcMatch = value.match(/src=["']([^"']+)["']/i);
  if (srcMatch?.[1]) {
    target = srcMatch[1];
  }

  // Extract @lat,lng(,zoom) pattern from Google Maps URLs
  const atMatch = target.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?:,(\d+(?:\.\d+)?)z)?/);
  if (atMatch) {
    return {
      lat: atMatch[1],
      lng: atMatch[2],
      zoom: atMatch[3] ? Math.min(19, Math.max(8, Math.round(Number(atMatch[3])))) : undefined,
      linkUrl: target.startsWith('http') ? target : `https://maps.google.com/?q=${atMatch[1]},${atMatch[2]}`,
    };
  }

  // Extract !3dLAT!4dLNG pattern from Google Maps place URLs
  const pbMatch = target.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  if (pbMatch) {
    return {
      lat: pbMatch[1],
      lng: pbMatch[2],
      linkUrl: target.startsWith('http') ? target : `https://maps.google.com/?q=${pbMatch[1]},${pbMatch[2]}`,
    };
  }

  // Extract raw "lat, lng" coordinate input
  const coordMatch = target.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);
  if (coordMatch) {
    return {
      lat: coordMatch[1],
      lng: coordMatch[2],
      linkUrl: `https://maps.google.com/?q=${coordMatch[1]},${coordMatch[2]}`,
    };
  }

  // Extract ?q=... or ?query=... from a Google Maps URL
  try {
    if (target.startsWith('http')) {
      const url = new URL(target);
      const q = url.searchParams.get('q') || url.searchParams.get('query');
      if (q) {
        const qCoords = q.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);
        if (qCoords) {
          return {
            lat: qCoords[1],
            lng: qCoords[2],
            linkUrl: `https://maps.google.com/?q=${qCoords[1]},${qCoords[2]}`,
          };
        }
        return {
          query: q,
          linkUrl: `https://maps.google.com/?q=${encodeURIComponent(q)}`,
        };
      }
      const placeMatch = url.pathname.match(/\/maps\/place\/([^/]+)/i);
      if (placeMatch?.[1]) {
        const decoded = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
        return {
          query: decoded,
          linkUrl: target,
        };
      }
    }
  } catch {
    // Ignore malformed URLs and treat as plain search text
  }

  return {
    query: target,
    linkUrl: `https://maps.google.com/?q=${encodeURIComponent(target)}`,
  };
}

export function buildMapUrls(contact) {
  const latStr = String(contact?.mapLatitude ?? '').trim();
  const lngStr = String(contact?.mapLongitude ?? '').trim();
  const hasValidCoords =
    latStr !== '' &&
    lngStr !== '' &&
    Number.isFinite(Number(latStr)) &&
    Number.isFinite(Number(lngStr));

  const zoomNum = Number(contact?.mapZoom);
  const zoom = Number.isFinite(zoomNum) ? Math.min(19, Math.max(8, Math.round(zoomNum))) : 15;

  const queryTerm = hasValidCoords
    ? `${latStr},${lngStr}`
    : String(contact?.mapEmbedQuery || contact?.address?.en || 'C-Scheme, Jaipur, Rajasthan').trim();

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    queryTerm,
  )}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;

  const linkUrl =
    String(contact?.mapLinkUrl || '').trim() ||
    `https://maps.google.com/?q=${encodeURIComponent(queryTerm)}`;

  return { embedUrl, linkUrl, queryTerm, hasValidCoords, zoom };
}
