export const CATALOG_CATEGORIES = [
  'Men’s Ethnic & Formals',
  'Women’s Sarees & Western',
  'Kids Festive Wear',
  'Casuals & Denim',
  'Bridal & Wedding Couture',
  'Accessories & Stoles',
];

export const ALPHA_SIZES_S_XL = ['S', 'M', 'L', 'XL'];
export const ALPHA_SIZES_EXTENDED = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const NUMERIC_SIZES_18_40 = ['18', '20', '22', '24', '26', '28', '30', '32', '34', '36', '38', '40'];
export const SPECIAL_SIZES = ['Free Size', 'One Size', 'Custom', 'Custom Fit', 'Custom Blouse'];

export const SIZE_PRESETS = [
  {
    id: 's-xl',
    label: { en: 'S – XL', hi: 'S – XL' },
    sizes: ALPHA_SIZES_S_XL,
  },
  {
    id: 'xs-xxl',
    label: { en: 'XS – XXL', hi: 'XS – XXL' },
    sizes: ALPHA_SIZES_EXTENDED,
  },
  {
    id: '18-40',
    label: { en: '18 – 40 (All)', hi: '18 – 40 (सभी)' },
    sizes: NUMERIC_SIZES_18_40,
  },
  {
    id: '18-28',
    label: { en: '18 – 28 (Kids)', hi: '18 – 28 (किड्स)' },
    sizes: ['18', '20', '22', '24', '26', '28'],
  },
  {
    id: '30-40',
    label: { en: '30 – 40 (Adult)', hi: '30 – 40 (वयस्क)' },
    sizes: ['30', '32', '34', '36', '38', '40'],
  },
];

const ALPHA_ORDER = new Map(['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'].map((s, i) => [s, i]));

export function sortSizes(sizes = []) {
  const unique = Array.from(new Set(sizes.map((s) => String(s).trim()).filter(Boolean)));
  return unique.sort((a, b) => {
    const aUpper = a.toUpperCase();
    const bUpper = b.toUpperCase();
    const aAlpha = ALPHA_ORDER.get(aUpper);
    const bAlpha = ALPHA_ORDER.get(bUpper);
    const aNum = /^\d+(\.\d+)?$/.test(a) ? Number(a) : null;
    const bNum = /^\d+(\.\d+)?$/.test(b) ? Number(b) : null;

    if (aAlpha !== undefined && bAlpha !== undefined) return aAlpha - bAlpha;
    if (aAlpha !== undefined && bNum !== null) return -1;
    if (aNum !== null && bAlpha !== undefined) return 1;
    if (aNum !== null && bNum !== null) return aNum - bNum;
    if (aAlpha !== undefined || aNum !== null) return -1;
    if (bAlpha !== undefined || bNum !== null) return 1;
    return a.localeCompare(b);
  });
}

export const DEFAULT_CATALOG = [
  {
    id: 'garment-ivory-bandhgala',
    name: {
      en: 'Ivory Raw-Silk Jodhpuri Bandhgala',
      hi: 'आइवरी रॉ-सिल्क जोधपुरी बंदगला',
    },
    category: 'Men’s Ethnic & Formals',
    badge: { en: 'Signature Piece', hi: 'सिग्नेचर पीस' },
    fabricNote: {
      en: '100% Pure Tussar Raw Silk • Bemberg Lining',
      hi: '100% शुद्ध टसर रॉ सिल्क • बेम्बर्ग लाइनिंग',
    },
    fitNote: {
      en: 'Tailored Structured Fit • Bespoke Hemming Included',
      hi: 'टेलर्ड स्ट्रक्चर्ड फिट • कस्टम फिटिंग शामिल',
    },
    sizes: ['S', 'M', 'L', 'XL', '36', '38', '40', 'Custom'],
    priceOptional: '',
    description: {
      en: 'Hand-finished mandarin collar jacket featuring antique brushed-brass buttons and clean architectural shoulders, paired effortlessly with pleated ivory trousers.',
      hi: 'एंटीक ब्रास बटन और सटीक कंधों वाली हस्तनिर्मित मैंडरिन कॉलर जैकेट, जो प्लीटेड आइवरी ट्राउज़र के साथ शाही लुक देती है।',
    },
    whatsappMessage: {
      en: 'Hello Noor & Loom, I would like to enquire about the Ivory Raw-Silk Jodhpuri Bandhgala.',
      hi: 'नमस्ते नूर एंड लूम, मुझे आइवरी रॉ-सिल्क जोधपुरी बंदगला के बारे में जानकारी चाहिए।',
    },
    imageKey: 'mens-ethnic',
    imageUrl: '',
  },
  {
    id: 'garment-rosewood-tissue-saree',
    name: {
      en: 'Rosewood & Champagne Tissue Silk Saree',
      hi: 'रोज़वुड और शैम्पेन टिश्यू सिल्क साड़ी',
    },
    category: 'Women’s Sarees & Western',
    badge: { en: 'Festive Pick', hi: 'उत्सव पसंद' },
    fabricNote: {
      en: 'Handwoven Chanderi Tissue Silk • Zari Border',
      hi: 'हैंडलूम चंदेरी टिश्यू सिल्क • ज़री बॉर्डर',
    },
    fitNote: {
      en: '5.5m Drape + 1m Unstitched Silk Blouse Piece',
      hi: '5.5 मीटर ड्रेप + 1 मीटर अनस्टिच्ड सिल्क ब्लाउज़ पीस',
    },
    sizes: ['Free Size', 'Custom Blouse'],
    priceOptional: '',
    description: {
      en: 'Luminous dual-tone Chanderi tissue weave catching warm golden light with an intricate antique zari pallu and tailored minimalist blouse fabric.',
      hi: 'सुनहरी चमक वाली दो-रंगी चंदेरी टिश्यू साड़ी, जिसमें एंटीक ज़री पल्लू और कस्टम ब्लाउज़ कपड़ा शामिल है।',
    },
    whatsappMessage: {
      en: 'Hello Noor & Loom, I would like to enquire about the Rosewood & Champagne Tissue Silk Saree.',
      hi: 'नमस्ते नूर एंड लूम, मुझे रोज़वुड और शैम्पेन टिश्यू सिल्क साड़ी के बारे में जानकारी चाहिए।',
    },
    imageKey: 'womens-saree',
    imageUrl: '',
  },
  {
    id: 'garment-alabaster-cape-set',
    name: {
      en: 'Alabaster Silk Drape & Sculpted Cape',
      hi: 'अलाबास्टर सिल्क ड्रेप और स्कल्प्टेड केप',
    },
    category: 'Women’s Sarees & Western',
    badge: { en: 'New Arrival', hi: 'नया आगमन' },
    fabricNote: {
      en: 'Pure Mulberry Crepe Silk • Organza Trim',
      hi: 'शुद्ध मलबरी क्रेप सिल्क • ऑर्गेंज़ा ट्रिम',
    },
    fitNote: {
      en: 'Fluid Relaxed Silhouette',
      hi: 'फ्लुइड रिलैक्स्ड सिल्हूट',
    },
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    priceOptional: '',
    description: {
      en: 'An editorial Indo-Western ensemble pairing a flowing alabaster silk drape with a softly structured champagne-gold overlay jacket.',
      hi: 'प्रवाहमय आइवरी सिल्क ड्रेप के साथ सॉफ्ट स्ट्रक्चर्ड शैम्पेन-गोल्ड जैकेट का आधुनिक इंडो-वेस्टर्न संयोजन।',
    },
    whatsappMessage: {
      en: 'Hello Noor & Loom, I would like to enquire about the Alabaster Silk Drape & Sculpted Cape.',
      hi: 'नमस्ते नूर एंड लूम, मुझे अलाबास्टर सिल्क ड्रेप और स्कल्प्टेड केप के बारे में जानकारी चाहिए।',
    },
    imageKey: 'hero-main',
    imageUrl: '',
  },
  {
    id: 'garment-zardozi-bridal-lehenga',
    name: {
      en: 'Crimson Velvet Zardozi Bridal Lehenga',
      hi: 'क्रिमसन वेलवेट ज़रदोज़ी ब्राइडल लहंगा',
    },
    category: 'Bridal & Wedding Couture',
    badge: { en: 'Bespoke Couture', hi: 'बेस्पोक कुट्योर' },
    fabricNote: {
      en: 'Micro Silk Velvet • Hand-Embroidered Dabka & Zardozi',
      hi: 'माइक्रो सिल्क वेलवेट • हस्तनिर्मित दबका और ज़रदोज़ी',
    },
    fitNote: {
      en: 'Made to Measure • Double Dupatta Set',
      hi: 'मेड टू मेज़र • डबल दुपट्टा सेट',
    },
    sizes: ['Custom Fit', 'S', 'M', 'L'],
    priceOptional: '',
    description: {
      en: 'Heirloom bridal lehenga crafted over 240 artisan hours in deep rosewood-crimson velvet with architectural palace motifs and sheer gold-edged organza veil.',
      hi: '240 से अधिक कारीगर घंटों में तैयार गहरे रोज़वुड-क्रिमसन वेलवेट पर शाही दबका-ज़रदोज़ी कढ़ाई और ऑर्गेंज़ा ओढ़नी।',
    },
    whatsappMessage: {
      en: 'Hello Noor & Loom, I would like to book a bridal consultation for the Crimson Velvet Zardozi Lehenga.',
      hi: 'नमस्ते नूर एंड लूम, मुझे क्रिमसन वेलवेट ज़रदोज़ी ब्राइडल लहंगा के लिए ब्राइडल परामर्श बुक करना है।',
    },
    imageKey: 'bridal-couture',
    imageUrl: '',
  },
  {
    id: 'garment-selvedge-overshirt',
    name: {
      en: 'Artisanal Selvedge Denim & Khadi Set',
      hi: 'आर्टिसनल सेल्वेज डेनिम और खादी सेट',
    },
    category: 'Casuals & Denim',
    badge: { en: 'Pure Cotton', hi: 'शुद्ध कॉटन' },
    fabricNote: {
      en: '12oz Indigo Selvedge Denim • Handspun Khadi Inner',
      hi: '12oz इंडिगो सेल्वेज डेनिम • हस्तनिर्मित खादी इनर',
    },
    fitNote: {
      en: 'Boxy Contemporary Cut',
      hi: 'बॉक्सी कंटेम्परेरी कट',
    },
    sizes: ['S', 'M', 'L', 'XL'],
    priceOptional: '',
    description: {
      en: 'Natural indigo-dyed selvedge denim overshirt featuring contrast copper topstitching, layered over an airy cream handspun khadi linen shirt.',
      hi: 'प्राकृतिक इंडिगो सेल्वेज डेनिम ओवरशर्ट और हवादार क्रीम खादी-लिनन शर्ट का सहज आधुनिक संयोजन।',
    },
    whatsappMessage: {
      en: 'Hello Noor & Loom, I would like to enquire about the Artisanal Selvedge Denim & Khadi Set.',
      hi: 'नमस्ते नूर एंड लूम, मुझे आर्टिसनल सेल्वेज डेनिम और खादी सेट के बारे में जानकारी चाहिए।',
    },
    imageKey: 'casuals-denim',
    imageUrl: '',
  },
  {
    id: 'garment-kids-saffron-festive',
    name: {
      en: 'Saffron Silk & Brocade Kids Festive Edit',
      hi: 'केसरिया सिल्क और ब्रोकेड किड्स फेस्टिव सेट',
    },
    category: 'Kids Festive Wear',
    badge: { en: 'Soft Organic', hi: 'मुलायम ऑर्गेनिक' },
    fabricNote: {
      en: 'Mulmul-Lined Banarasi Brocade & Raw Silk',
      hi: 'मलमल लाइनिंग युक्त बनारसी ब्रोकेड और सिल्क',
    },
    fitNote: {
      en: 'Comfort Elastic Waist • Breathable Lining',
      hi: 'आरामदायक इलास्टिक कमर • सांस लेने योग्य लाइनिंग',
    },
    sizes: ['18', '20', '22', '24', '26', '28', '30', '32'],
    priceOptional: '',
    description: {
      en: 'Gentle-on-skin festive kurta-dhoti and mini brocade lehenga ensembles finished with soft cotton mulmul lining for joyful, itch-free celebrations.',
      hi: 'बच्चों की कोमल त्वचा के लिए शुद्ध मलमल लाइनिंग वाले उत्सव सिल्क कुर्ता और ब्रोकेड लहंगा सेट।',
    },
    whatsappMessage: {
      en: 'Hello Noor & Loom, I would like to enquire about the Kids Festive Wear collection.',
      hi: 'नमस्ते नूर एंड लूम, मुझे किड्स फेस्टिव वियर संग्रह के बारे में जानकारी चाहिए।',
    },
    imageKey: 'kids-festive',
    imageUrl: '',
  },
  {
    id: 'garment-pashmina-stole-suite',
    name: {
      en: 'Handwoven Kashmiri Pashmina & Silk Suite',
      hi: 'हस्तनिर्मित कश्मीरी पश्मीना और सिल्क सूट',
    },
    category: 'Accessories & Stoles',
    badge: { en: 'Heirloom Craft', hi: 'विरासत शिल्प' },
    fabricNote: {
      en: 'Pure Hand-Spun Pashmina • Mulberry Silk Accent',
      hi: 'शुद्ध हस्तनिर्मित पश्मीना • मलबरी सिल्क',
    },
    fitNote: {
      en: '200cm × 70cm Stole + Gift Boxed Accessories',
      hi: '200×70 सेमी स्टोल + गिफ्ट बॉक्स पैकेजिंग',
    },
    sizes: ['One Size'],
    priceOptional: '',
    description: {
      en: 'Featherlight champagne pashmina stole with hand-knotted tassels, complemented by pure silk pocket squares and hand-cast brass cufflinks.',
      hi: 'हस्तनिर्मित टैसल्स के साथ हल्की शैम्पेन पश्मीना स्टोल, शुद्ध सिल्क पॉकेट स्क्वायर और ब्रास कफलिंक्स।',
    },
    whatsappMessage: {
      en: 'Hello Noor & Loom, I would like to enquire about the Handwoven Kashmiri Pashmina & Silk Suite.',
      hi: 'नमस्ते नूर एंड लूम, मुझे कश्मीरी पश्मीना स्टोल और एक्सेसरीज़ के बारे में जानकारी चाहिए।',
    },
    imageKey: 'accessories-stoles',
    imageUrl: '',
  },
  {
    id: 'garment-linen-atelier-jacket',
    name: {
      en: 'Tailored European Linen Atelier Jacket',
      hi: 'टेलर्ड यूरोपियन लिनन एटेलियर जैकेट',
    },
    category: 'Men’s Ethnic & Formals',
    badge: { en: 'Atelier Edit', hi: 'एटेलियर एडिट' },
    fabricNote: {
      en: '100% Belgian Flax Linen • Half-Canvas Construction',
      hi: '100% बेल्जियन फ्लैक्स लिनन • हाफ-कैनवास निर्माण',
    },
    fitNote: {
      en: 'Sharp Tailored Fit • Custom Sleeve Finish',
      hi: 'शार्प टेलर्ड फिट • कस्टम स्लीव फिनिश',
    },
    sizes: ['S', 'M', 'L', 'XL', '34', '36', '38', '40'],
    priceOptional: '',
    description: {
      en: 'Breathable summer-to-evening unstructured blazer crafted in sun-washed alabaster linen with horn buttons and hand-pick stitching.',
      hi: 'प्राकृतिक धूप में धुले आइवरी लिनन से बनी सांस लेने योग्य ब्लेज़र, हॉर्न बटन और बारीक हैंड-स्टिचिंग के साथ।',
    },
    whatsappMessage: {
      en: 'Hello Noor & Loom, I would like to enquire about the Tailored European Linen Atelier Jacket.',
      hi: 'नमस्ते नूर एंड लूम, मुझे टेलर्ड यूरोपियन लिनन एटेलियर जैकेट के बारे में जानकारी चाहिए।',
    },
    imageKey: 'hero-detail',
    imageUrl: '',
  },
];
