import { Language } from '../types';

export interface Translations {
  nav: {
    home: string;
    about: string;
    availablePlots: string;
    projects: string;
    facilities: string;
    gallery: string;
    testimonials: string;
    contact: string;
    bookSiteVisit: string;
    ownerLogin: string;
  };
  hero: {
    taglineLine1: string;
    taglineLine2: string;
    taglineLine3: string;
    taglineHighlight: string;
    supportingText: string;
    viewPlots: string;
    bookSiteVisit: string;
    contactWhatsApp: string;
    callNow: string;
    sinceTrust: string;
    trustedCustomers: string;
  };
  priceBanner: {
    startingFrom: string;
    priceRange: string;
    perGuntha: string;
    startingValue: string;
    rangeValue: string;
    gunthaValue: string;
    conditionsApply: string;
  };
  about: {
    heading: string;
    subHeading: string;
    description: string;
    description2: string;
    readMore: string;
    badgeSince: string;
    badgeCustomers: string;
    badgeLocations: string;
    badgeDocs: string;
  };
  plots: {
    heading: string;
    subHeading: string;
    filterAll: string;
    filterAvailable: string;
    filterReserved: string;
    filterSold: string;
    plotNo: string;
    size: string;
    facing: string;
    road: string;
    price: string;
    perGuntha: string;
    viewDetails: string;
    bookVisit: string;
    whatsApp: string;
    call: string;
    noPlots: string;
    availableBadge: string;
    reservedBadge: string;
    soldBadge: string;
  };
  projects: {
    heading: string;
    subHeading: string;
    viewPlots: string;
    totalPlots: string;
    available: string;
    roadWidth: string;
    exploreProject: string;
  };
  facilities: {
    heading: string;
    subHeading: string;
    f1Title: string;
    f1Desc: string;
    f2Title: string;
    f2Desc: string;
    f3Title: string;
    f3Desc: string;
    f4Title: string;
    f4Desc: string;
    f5Title: string;
    f5Desc: string;
    f6Title: string;
    f6Desc: string;
    f7Title: string;
    f7Desc: string;
    f8Title: string;
    f8Desc: string;
  };
  whyUs: {
    heading: string;
    subHeading: string;
    p1Title: string;
    p1Desc: string;
    p2Title: string;
    p2Desc: string;
    p3Title: string;
    p3Desc: string;
    p4Title: string;
    p4Desc: string;
    p5Title: string;
    p5Desc: string;
    p6Title: string;
    p6Desc: string;
  };
  gallery: {
    heading: string;
    subHeading: string;
    filterAll: string;
    filterAerial: string;
    filterEntrance: string;
    filterRoads: string;
    filterGreenery: string;
  };
  testimonials: {
    heading: string;
    subHeading: string;
    verifiedBuyer: string;
  };
  cta: {
    heading: string;
    text: string;
    callNow: string;
    whatsappUs: string;
    instagram: string;
    emailUs: string;
    bookVisitBtn: string;
  };
  footer: {
    aboutText: string;
    quickLinks: string;
    contactUs: string;
    officeAddress: string;
    workingHours: string;
    rightsReserved: string;
    tagline: string;
  };
}

export const translations: Record<Language, Translations> = {
  mr: {
    nav: {
      home: 'मुख्यपृष्ठ',
      about: 'आमच्याबद्दल',
      availablePlots: 'उपलब्ध प्लॉट्स',
      projects: 'प्रोजेक्ट्स',
      facilities: 'सुविधा',
      gallery: 'गॅलरी',
      testimonials: 'ग्राहक अनुभव',
      contact: 'संपर्क',
      bookSiteVisit: 'Site Visit बुक करा',
      ownerLogin: 'Owner Login',
    },
    hero: {
      taglineLine1: 'तुमच्या स्वप्नातील',
      taglineLine2: 'प्लॉटची सुरुवात',
      taglineLine3: 'आजच करा!',
      taglineHighlight: 'स्वप्नातील प्लॉट',
      supportingText: 'प्रीमियम लोकेशन, स्पष्ट कागदपत्रे आणि विश्वासार्ह प्लॉटिंग सेवा — तुमच्या सुरक्षित भविष्यासाठी योग्य गुंतवणूक.',
      viewPlots: 'Available Plots पहा',
      bookSiteVisit: 'Site Visit Book करा',
      contactWhatsApp: 'WhatsApp वर संपर्क करा',
      callNow: 'कॉल करा',
      sinceTrust: '२०२० पासून आपल्या सेवेत',
      trustedCustomers: '१००+ समाधानी ग्राहक',
    },
    priceBanner: {
      startingFrom: 'Plots Starting From',
      priceRange: 'Price Range',
      perGuntha: 'Price Per Guntha',
      startingValue: '₹४,९९,०००*',
      rangeValue: '₹४,९९,००० – ₹२०,००,०००*',
      gunthaValue: '₹२,५०,०००*',
      conditionsApply: '*अटी व नियम लागू. लोकेशन व साइज नुसार किमती बदलू शकतात.',
    },
    about: {
      heading: 'आमच्याबद्दल',
      subHeading: 'विश्वास, पारदर्शकता आणि दर्जेदार लँड डेव्हलपमेंट',
      description: '२०२० पासून Sai Sukh Land Developers आपल्या सेवेत अविरतपणे कार्यरत आहे. स्पष्ट व निर्वेध ७/१२ कागदपत्रे, मोक्याचे लोकेशन, दर्जेदार टाऊनशिप लँड डेव्हलपमेंट आणि ग्राहकभिमुख सेवा यामुळे आम्ही संपूर्ण परिसरात विश्वास संपादन केला आहे.',
      description2: 'प्रत्येक कुटुंबाचे स्वतःच्या हक्काच्या जमिनीचे आणि घराचे स्वप्न पूर्ण करणे हेच आमचे अंतिम ध्येय आहे. आम्ही केवळ जमिनीची विक्री करत नाही, तर तुमच्या सुरक्षित भविष्याची भक्कम पायाभरणी करतो.',
      readMore: 'आमच्याबद्दल अधिक जाणून घ्या →',
      badgeSince: '2020\nपासून सेवेत',
      badgeCustomers: '100+\nसमाधानी ग्राहक',
      badgeLocations: 'Premium\nलोकेशन्स',
      badgeDocs: 'Clear\nकागदपत्रे (७/१२)',
    },
    plots: {
      heading: 'उपलब्ध प्लॉट्स',
      subHeading: 'तुमच्या पसंतीनुसार उत्तम आकाराचे व मोक्याचे निवासी व व्यावसायिक प्लॉट्स',
      filterAll: 'सर्व प्लॉट्स',
      filterAvailable: 'उपलब्ध प्लॉट्स',
      filterReserved: 'राखीव प्लॉट्स',
      filterSold: 'विक्री झालेले',
      plotNo: 'प्लॉट क्र.',
      size: 'प्लॉट साइज',
      facing: 'दिशा (Facing)',
      road: 'रस्ता रुंदी',
      price: 'एकूण किंमत',
      perGuntha: 'दर प्रति गुंठा',
      viewDetails: 'तपशील पहा',
      bookVisit: 'Site Visit बुक करा',
      whatsApp: 'WhatsApp माहिती',
      call: 'थेट कॉल करा',
      noPlots: 'या फिल्टरनुसार सध्या कोणतेही प्लॉट्स उपलब्ध नाहीत.',
      availableBadge: 'उपलब्ध (Available)',
      reservedBadge: 'राखीव (Reserved)',
      soldBadge: 'विक्री झाले (Sold)',
    },
    projects: {
      heading: 'आमचे प्रोजेक्ट्स',
      subHeading: 'सुंदर निसर्गरम्य वातावरणातील अत्याधुनिक व विकसित प्लॉटिंग टाऊनशिप्स',
      viewPlots: 'प्लॉट्स पहा',
      totalPlots: 'एकूण प्लॉट्स',
      available: 'उपलब्ध',
      roadWidth: 'रस्ते',
      exploreProject: 'प्रोजेक्ट माहिती पहा',
    },
    facilities: {
      heading: 'प्रोजेक्टच्या सुविधा',
      subHeading: 'तुमच्या सुखकर आणि सुरक्षित निवासासाठी सर्व सोयीसुविधांनी सुसज्ज',
      f1Title: '20 Ft Wide Roads',
      f1Desc: 'पक्के डांबरी व काँक्रीटचे प्रशस्त अंतर्गत रस्ते',
      f2Title: 'Electricity Facility',
      f2Desc: 'महावितरण वीज जोडणी खांब व आधुनिक स्ट्रीट लाईट्स',
      f3Title: 'Clear Documentation',
      f3Desc: '१००% निर्वेध ७/१२, NA/NA मंजूर, स्पष्ट व कायदेशीर कागदपत्रे',
      f4Title: 'Prime Location',
      f4Desc: 'हायवे व मुख्य शहरापासून अत्यंत जवळ मोक्याचे लोकेशन',
      f5Title: 'Near Village',
      f5Desc: 'नागरी वस्तीजवळ सुरक्षित व शांत कौटुंबिक परिसर',
      f6Title: 'Water Facility',
      f6Desc: '२४ तास मुबलक पाणीपुरवठा व बोरवेल/पाईपलाईन सोय',
      f7Title: 'Green & Peaceful',
      f7Desc: 'हिरवेगार वृक्षारोपण, ऑक्सिजन पार्क व प्रदूषणमुक्त वातावरण',
      f8Title: 'Nearby Market & Needs',
      f8Desc: 'दैनिक गरजा, बाजारपेठ, शाळा व हॉस्पिटल हाकेच्या अंतरावर',
    },
    whyUs: {
      heading: 'Sai Sukh Land Developers का?',
      subHeading: 'जमीन खरेदी करताना ग्राहकांची पहिली आणि विश्वासार्ह पसंती',
      p1Title: 'विश्वास',
      p1Desc: '१००+ समाधानी ग्राहक कुटुंबांचा दृढ विश्वास व सकारात्मक अनुभव',
      p2Title: 'अनुभव',
      p2Desc: '२०२० पासून लँड डेव्हलपमेंट व प्लॉटिंग क्षेत्रातील यशस्वी अनुभव',
      p3Title: 'पारदर्शकता',
      p3Desc: 'स्पष्ट कागदपत्रे, वकिलांमार्फत सर्च रिपोर्ट आणि पारदर्शक व्यवहार',
      p4Title: 'योग्य लोकेशन',
      p4Desc: 'भविष्यात उत्तम परतावा मिळवून देणारी व शहरालगतची मोक्याची ठिकाणे',
      p5Title: 'दर्जेदार डेव्हलपमेंट',
      p5Desc: 'आकर्षक प्रवेशद्वार, भक्कम सीमाभिंत, रुंद रस्ते व निसर्गरम्य विकास',
      p6Title: 'ग्राहक सेवा',
      p6Desc: 'मोफत Site Visit पासून ते खरेदीखत व ताबा देईपर्यंत पूर्ण सहकार्य',
    },
    gallery: {
      heading: 'फोटो गॅलरी',
      subHeading: 'आमच्या विविध प्रोजेक्ट्सची प्रत्यक्ष डेव्हलपमेंट व सौंदर्य',
      filterAll: 'सर्व फोटोज',
      filterAerial: 'Township Aerial',
      filterEntrance: 'प्रवेशद्वार (Entrance)',
      filterRoads: 'रस्ते व प्लॉट्स',
      filterGreenery: 'वृक्षारोपण व सुविधा',
    },
    testimonials: {
      heading: '100+ Trusted Customers',
      subHeading: 'आमच्या समाधानी ग्राहकांचे मनोगत व अनुभव',
      verifiedBuyer: 'व्हेरिफाइड ग्राहक',
    },
    cta: {
      heading: 'तुमच्या स्वप्नातील प्लॉट प्रत्यक्ष पाहण्यासाठी आजच संपर्क करा!',
      text: 'आजच मोफत Site Visit बुक करा आणि आमच्या प्रोजेक्टची लोकेशन, प्लॉट्स व सुविधा स्वतः प्रत्यक्ष पाहा.',
      callNow: 'Call Now',
      whatsappUs: 'WhatsApp Us',
      instagram: 'Follow on Instagram',
      emailUs: 'Email Us',
      bookVisitBtn: 'मोफत Site Visit बुक करा',
    },
    footer: {
      aboutText: 'Sai Sukh Land Developers — प्लॉटिंग आणि लँड डेव्हलपमेंट मधील विश्वासार्ह नाव. सुरक्षित, पारदर्शक आणि उच्च परतावा देणारी गुंतवणूक.',
      quickLinks: 'महत्त्वाच्या लिंक्स',
      contactUs: 'संपर्क करा',
      officeAddress: 'साई सुख लँड डेव्हलपर्स, मुख्य कार्यालय, महाराष्ट्र',
      workingHours: 'सकाळी ९:०० ते संध्याकाळी ७:०० (सर्व दिवस)',
      rightsReserved: '© 2026 Sai Sukh Land Developers. All Rights Reserved.',
      tagline: 'Plotting & Land Development',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      availablePlots: 'Available Plots',
      projects: 'Projects',
      facilities: 'Facilities',
      gallery: 'Gallery',
      testimonials: 'Testimonials',
      contact: 'Contact',
      bookSiteVisit: 'Book Site Visit',
      ownerLogin: 'Owner Login',
    },
    hero: {
      taglineLine1: 'Start Your Journey to Your',
      taglineLine2: 'Dream Plot',
      taglineLine3: 'Today!',
      taglineHighlight: 'Dream Plot',
      supportingText: 'Premium Location, Clear Documentation & Trusted Plotting Services — The Right Investment for Your Secure Future.',
      viewPlots: 'View Available Plots',
      bookSiteVisit: 'Book Site Visit',
      contactWhatsApp: 'Chat on WhatsApp',
      callNow: 'Call Now',
      sinceTrust: 'Serving You Since 2020',
      trustedCustomers: '100+ Trusted Customers',
    },
    priceBanner: {
      startingFrom: 'Plots Starting From',
      priceRange: 'Price Range',
      perGuntha: 'Price Per Guntha',
      startingValue: '₹4,99,000*',
      rangeValue: '₹4,99,000 – ₹20,00,000*',
      gunthaValue: '₹2,50,000*',
      conditionsApply: '*T&C Apply. Prices may vary depending on plot size and location.',
    },
    about: {
      heading: 'About Us',
      subHeading: 'Trust, Transparency, and Quality Land Development',
      description: 'Sai Sukh Land Developers has been serving clients since 2020 with excellence. Clear documentation, prime strategic locations, superior township plotting infrastructure, and trustworthy customer support have earned us widespread client confidence.',
      description2: 'Our mission is to help every family achieve their dream of land and home ownership through secure, legally vetted, and high-growth property investments.',
      readMore: 'Learn More About Us →',
      badgeSince: '2020\nSince',
      badgeCustomers: '100+\nTrusted Customers',
      badgeLocations: 'Premium\nLocations',
      badgeDocs: 'Clear\nDocumentation (7/12)',
    },
    plots: {
      heading: 'Available Plots',
      subHeading: 'Explore premium residential & commercial plotted layouts suited to your needs',
      filterAll: 'All Plots',
      filterAvailable: 'Available Plots',
      filterReserved: 'Reserved Plots',
      filterSold: 'Sold Out',
      plotNo: 'Plot No.',
      size: 'Plot Size',
      facing: 'Facing',
      road: 'Road Width',
      price: 'Total Price',
      perGuntha: 'Rate / Guntha',
      viewDetails: 'View Details',
      bookVisit: 'Book Site Visit',
      whatsApp: 'WhatsApp Enquiry',
      call: 'Direct Call',
      noPlots: 'No plots found matching this filter criteria.',
      availableBadge: 'Available',
      reservedBadge: 'Reserved',
      soldBadge: 'Sold Out',
    },
    projects: {
      heading: 'Our Projects',
      subHeading: 'Modern, well-planned plotted communities in serene surroundings',
      viewPlots: 'View Plots',
      totalPlots: 'Total Plots',
      available: 'Available',
      roadWidth: 'Roads',
      exploreProject: 'Explore Project',
    },
    facilities: {
      heading: 'Project Facilities',
      subHeading: 'Equipped with modern infrastructure for a comfortable lifestyle',
      f1Title: '20 Ft Wide Roads',
      f1Desc: 'Wide asphalt & concrete internal access roads',
      f2Title: 'Electricity Facility',
      f2Desc: 'Reliable power connections, transformer, and modern street lights',
      f3Title: 'Clear Documentation',
      f3Desc: '100% crystal-clear title, verified 7/12 extract & sanctioned layouts',
      f4Title: 'Prime Location',
      f4Desc: 'Excellent connectivity close to highways and key growth centers',
      f5Title: 'Near Village',
      f5Desc: 'Safe, lively community surroundings close to residential settlements',
      f6Title: 'Water Facility',
      f6Desc: '24/7 dedicated water supply, borewell pipeline connection',
      f7Title: 'Green & Peaceful',
      f7Desc: 'Lush tree plantations, landscaped boundaries & pollution-free air',
      f8Title: 'Nearby Market & Needs',
      f8Desc: 'Supermarkets, schools, clinics & public transport within minutes',
    },
    whyUs: {
      heading: 'Why Sai Sukh Land Developers?',
      subHeading: 'The preferred and trusted choice for land and plot investments',
      p1Title: 'Trust',
      p1Desc: '100+ happy families with verified customer satisfaction',
      p2Title: 'Experience',
      p2Desc: 'Proven track record of quality land development since 2020',
      p3Title: 'Transparency',
      p3Desc: 'Clean legal paperwork, title searches, and zero hidden charges',
      p4Title: 'Prime Locations',
      p4Desc: 'Strategically selected plots offering massive future capital growth',
      p5Title: 'Superior Development',
      p5Desc: 'Grand entrance arch, security fencing, streetlights & paved roads',
      p6Title: 'Dedicated Service',
      p6Desc: 'End-to-end guidance from free site visits to registry and handover',
    },
    gallery: {
      heading: 'Project Gallery',
      subHeading: 'Actual on-ground development and aesthetic highlights of our sites',
      filterAll: 'All Photos',
      filterAerial: 'Township Aerial',
      filterEntrance: 'Entrance & Gates',
      filterRoads: 'Roads & Plots',
      filterGreenery: 'Greenery & Amenities',
    },
    testimonials: {
      heading: '100+ Trusted Customers',
      subHeading: 'Read what our satisfied plot owners have to say',
      verifiedBuyer: 'Verified Plot Owner',
    },
    cta: {
      heading: 'Contact Us Today to See Your Dream Plot in Person!',
      text: 'Schedule a free site visit today to experience the location, layout, and infrastructure for yourself.',
      callNow: 'Call Now',
      whatsappUs: 'WhatsApp Us',
      instagram: 'Follow on Instagram',
      emailUs: 'Email Us',
      bookVisitBtn: 'Book Free Site Visit',
    },
    footer: {
      aboutText: 'Sai Sukh Land Developers — The trusted name in plotting & land development. Secure, transparent, and high-return property investments.',
      quickLinks: 'Quick Links',
      contactUs: 'Contact Us',
      officeAddress: 'Sai Sukh Land Developers, Main Office, Maharashtra',
      workingHours: '9:00 AM – 7:00 PM (All 7 Days)',
      rightsReserved: '© 2026 Sai Sukh Land Developers. All Rights Reserved.',
      tagline: 'Plotting & Land Development',
    },
  },
  hi: {
    nav: {
      home: 'मुख्य पृष्ठ',
      about: 'हमारे बारे में',
      availablePlots: 'उपलब्ध प्लॉट्स',
      projects: 'प्रोजेक्ट्स',
      facilities: 'सुविधाएं',
      gallery: 'गैलरी',
      testimonials: 'ग्राहक समीक्षा',
      contact: 'संपर्क',
      bookSiteVisit: 'साइट विजिट बुक करें',
      ownerLogin: 'Owner Login',
    },
    hero: {
      taglineLine1: 'अपने सपनों के',
      taglineLine2: 'प्लॉट की शुरुआत',
      taglineLine3: 'आज ही करें!',
      taglineHighlight: 'सपनों के प्लॉट',
      supportingText: 'प्रीमियम लोकेशन, स्पष्ट कागजात और विश्वसनीय प्लॉटिंग सेवा — आपके सुरक्षित भविष्य के लिए सही निवेश।',
      viewPlots: 'Available Plots देखें',
      bookSiteVisit: 'Site Visit बुक करें',
      contactWhatsApp: 'WhatsApp पर संपर्क करें',
      callNow: 'कॉल करें',
      sinceTrust: '2020 से आपकी सेवा में',
      trustedCustomers: '100+ संतुष्ट ग्राहक',
    },
    priceBanner: {
      startingFrom: 'Plots Starting From',
      priceRange: 'Price Range',
      perGuntha: 'Price Per Guntha',
      startingValue: '₹4,99,000*',
      rangeValue: '₹4,99,000 – ₹20,00,000*',
      gunthaValue: '₹2,50,000*',
      conditionsApply: '*नियम व शर्तें लागू। लोकेशन व प्लॉट साइज के अनुसार कीमतें भिन्न हो सकती हैं।',
    },
    about: {
      heading: 'हमारे बारे में',
      subHeading: 'विश्वास, पारदर्शिता और उच्च गुणवत्ता वाला लैंड डेवलपमेंट',
      description: '2020 से Sai Sukh Land Developers आपकी सेवा में लगातार कार्यरत है। स्पष्ट कागजात, बेहतरीन लोकेशन, गुणवत्तापूर्ण टाउनशिप लैंड डेवलपमेंट और भरोसेमंद सेवा के कारण हमने ग्राहकों का अटूट विश्वास जीता है।',
      description2: 'हमारा उद्देश्य हर परिवार के अपने खुद के प्लॉट और घर के सपने को साकार करना और उन्हें सुरक्षित निवेश का भरोसा देना है।',
      readMore: 'अधिक जानकारी प्राप्त करें →',
      badgeSince: '2020\nसे कार्यरत',
      badgeCustomers: '100+\nविश्वसनीय ग्राहक',
      badgeLocations: 'Premium\nलोकेशंस',
      badgeDocs: 'Clear\nकागजात (7/12)',
    },
    plots: {
      heading: 'उपलब्ध प्लॉट्स',
      subHeading: 'अपनी पसंद के अनुसार आवासीय और व्यावसायिक प्लॉट्स का चयन करें',
      filterAll: 'सभी प्लॉट्स',
      filterAvailable: 'उपलब्ध प्लॉट्स',
      filterReserved: 'आरक्षित प्लॉट्स',
      filterSold: 'बिके हुए',
      plotNo: 'प्लॉट नं.',
      size: 'प्लॉट साइज',
      facing: 'दिशा (Facing)',
      road: 'सड़क चौड़ाई',
      price: 'कुल कीमत',
      perGuntha: 'दर प्रति गुंठा',
      viewDetails: 'विवरण देखें',
      bookVisit: 'साइट विजिट बुक करें',
      whatsApp: 'WhatsApp पूछताछ',
      call: 'डायरेक्ट कॉल',
      noPlots: 'इस फिल्टर के तहत कोई प्लॉट उपलब्ध नहीं है।',
      availableBadge: 'उपलब्ध (Available)',
      reservedBadge: 'आरक्षित (Reserved)',
      soldBadge: 'बिक चुका (Sold)',
    },
    projects: {
      heading: 'हमारे प्रोजेक्ट्स',
      subHeading: 'प्राकृतिक व शांत वातावरण में सुनियोजित प्लॉटिंग टाउनशिप्स',
      viewPlots: 'प्लॉट्स देखें',
      totalPlots: 'कुल प्लॉट्स',
      available: 'उपलब्ध',
      roadWidth: 'सड़कें',
      exploreProject: 'प्रोजेक्ट देखें',
    },
    facilities: {
      heading: 'प्रोजेक्ट की सुविधाएं',
      subHeading: 'आपके आरामदायक और सुरक्षित जीवन के लिए सभी आधुनिक सुविधाएं',
      f1Title: '20 Ft Wide Roads',
      f1Desc: 'पक्के डामर व कंक्रीट की चौड़ी अंदरूनी सड़कें',
      f2Title: 'Electricity Facility',
      f2Desc: 'बिजली कनेक्शन व आधुनिक स्ट्रीट लाइट्स की व्यवस्था',
      f3Title: 'Clear Documentation',
      f3Desc: '100% स्पष्ट व कानूनी 7/12 कागजात व स्वीकृत लेआउट',
      f4Title: 'Prime Location',
      f4Desc: 'हाईवे और मुख्य शहर से नजदीक बेहतरीन लोकेशन',
      f5Title: 'Near Village',
      f5Desc: 'आबादी के करीब सुरक्षित व पारिवारिक माहौल',
      f6Title: 'Water Facility',
      f6Desc: '24 घंटे भरपूर पानी आपूर्ति व बोरवेल सुविधा',
      f7Title: 'Green & Peaceful',
      f7Desc: 'पेड़-पौधे, हरियाली और प्रदूषणमुक्त शांत वातावरण',
      f8Title: 'Nearby Market & Needs',
      f8Desc: 'दैनिक जरूरतें, बाजार, स्कूल और अस्पताल पास में',
    },
    whyUs: {
      heading: 'Sai Sukh Land Developers क्यों?',
      subHeading: 'जमीन खरीदने के लिए ग्राहकों की पहली और विश्वसनीय पसंद',
      p1Title: 'विश्वास',
      p1Desc: '100+ संतुष्ट परिवारों का मजबूत विश्वास',
      p2Title: 'अनुभव',
      p2Desc: '2020 से लैंड डेवलपमेंट व प्लॉटिंग का सफल अनुभव',
      p3Title: 'पारदर्शिता',
      p3Desc: 'स्पष्ट दस्तावेज और बिना किसी छिपे शुल्क के पारदर्शी व्यवहार',
      p4Title: 'उचित लोकेशन',
      p4Desc: 'भविष्य में उच्च रिटर्न देने वाली महत्वपूर्ण जगहें',
      p5Title: 'उत्कृष्ट विकास',
      p5Desc: 'आकर्षक प्रवेश द्वार, मजबूत बाउंड्री और चौड़ी सड़कें',
      p6Title: 'ग्राहक सहायता',
      p6Desc: 'मुफ्त साइट विजिट से लेकर रजिस्ट्री तक पूरा सहयोग',
    },
    gallery: {
      heading: 'फोटो गैलरी',
      subHeading: 'हमारे प्रोजेक्ट्स का वास्तविक विकास और सुंदरता',
      filterAll: 'सभी तस्वीरें',
      filterAerial: 'Township Aerial',
      filterEntrance: 'प्रवेश द्वार',
      filterRoads: 'सड़कें व प्लॉट्स',
      filterGreenery: 'हरियाली व सुविधाएं',
    },
    testimonials: {
      heading: '100+ Trusted Customers',
      subHeading: 'हमारे संतुष्ट प्लॉट मालिकों के अनुभव',
      verifiedBuyer: 'सत्यापित ग्राहक',
    },
    cta: {
      heading: 'अपने सपनों के प्लॉट को प्रत्यक्ष देखने के लिए आज ही संपर्क करें!',
      text: 'आज ही मुफ्त साइट विजिट बुक करें और प्रोजेक्ट की लोकेशन व सुविधाएं खुद देखें।',
      callNow: 'Call Now',
      whatsappUs: 'WhatsApp Us',
      instagram: 'Follow on Instagram',
      emailUs: 'Email Us',
      bookVisitBtn: 'मुफ्त साइट विजिट बुक करें',
    },
    footer: {
      aboutText: 'Sai Sukh Land Developers — प्लॉटिंग और लैंड डेवलपमेंट में एक भरोसेमंद नाम। सुरक्षित और उच्च रिटर्न वाला निवेश।',
      quickLinks: 'महत्वपूर्ण लिंक्स',
      contactUs: 'संपर्क करें',
      officeAddress: 'साई सुख लैंड डेवलपर्स, मुख्य कार्यालय, महाराष्ट्र',
      workingHours: 'सुबह 9:00 से शाम 7:00 (सातों दिन)',
      rightsReserved: '© 2026 Sai Sukh Land Developers. All Rights Reserved.',
      tagline: 'Plotting & Land Development',
    },
  },
};
