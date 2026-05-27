const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const themePanel = document.querySelector("#themePanel");
const themeToggle = document.querySelector("#themeToggle");
const swatches = document.querySelectorAll(".swatch");
const scrollTopButton = document.querySelector("#scrollTop");
const scrollDownButton = document.querySelector("#scrollDown");
let lastScrollY = window.scrollY;
const THEME_CLASSES = ["theme-deep", "theme-lime", "theme-ocean", "theme-sunset", "theme-royal", "theme-slate", "theme-coral"];
const WA_ICON = `<svg class="icon-wa" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;
const languageToggle = document.querySelector("#languageToggle");
const languageList = document.querySelector("#languageList");
const newsletterForm = document.querySelector("#newsletterForm");
const newsletterMessage = document.querySelector("#newsletterMessage");
const translations = {
  EN: {
    text: {
      ".brand strong": "Mayra Transport AI",
      ".brand small": "Smart Logistics",
      ".language-list button:nth-child(1)": "English",
      ".language-list button:nth-child(2)": "Hindi",
      ".main-nav a:nth-child(1)": "Home",
      ".main-nav a:nth-child(2)": "Services",
      ".main-nav a:nth-child(3)": "Process",
      ".main-nav a:nth-child(4)": "Fleet",
      ".main-nav a:nth-child(5)": "Contact",
      ".theme-card h2": "Color Settings",
      ".theme-card p": "Pick a round theme",
      ".nav-cta": "Get Quote",
      ".tracking-panel h2": "AI Track",
      ".tracking-panel label": "Consignment ID",
      "#trackResult": "Enter a demo ID to generate an AI shipment status.",
      ".ai-strip article:nth-child(1) strong": "Route Prediction",
      ".ai-strip article:nth-child(1) p": "Detects delays, toll pressure, traffic density, and better corridors.",
      ".ai-strip article:nth-child(2) strong": "Smart Matching",
      ".ai-strip article:nth-child(2) p": "Pairs cargo size, urgency, location, and vehicle availability.",
      ".ai-strip article:nth-child(3) strong": "Live Risk Score",
      ".ai-strip article:nth-child(3) p": "Flags route exceptions, late pickup risk, and unloading bottlenecks.",
      ".stats article:nth-child(1) span": "AI Service Zones",
      ".stats article:nth-child(2) span": "Smart Loads",
      ".stats article:nth-child(3) span": "Prediction Accuracy",
      ".stats article:nth-child(4) span": "Connected Vehicles",
      "#services .section-heading .eyebrow": "Intelligent service verticals",
      "#services .section-heading h2": "AI-assisted cargo planning for daily, project, and stored loads.",
      ".service-logo-row figure:nth-child(1) figcaption": "FTL Cargo",
      ".service-logo-row figure:nth-child(2) figcaption": "Part Load",
      ".service-logo-row figure:nth-child(3) figcaption": "Project Cargo",
      ".service-logo-row figure:nth-child(4) figcaption": "Warehouse",
      ".service-card:nth-child(1) h3": "AI Full Truck Loads",
      ".service-card:nth-child(1) p": "Dedicated vehicle movement with predictive route timing and automated dispatch suggestions.",
      ".service-card:nth-child(2) h3": "Smart Part Loads",
      ".service-card:nth-child(2) p": "Shared movement recommendations based on lane demand, capacity, and delivery windows.",
      ".service-card:nth-child(3) h3": "Risk-Aware ODC",
      ".service-card:nth-child(3) p": "Heavy and oversized movement planning with route constraints and checkpoint visibility.",
      ".service-card:nth-child(4) h3": "Warehouse Signals",
      ".service-card:nth-child(4) p": "Storage, loading, and dispatch support with queue alerts and inventory movement cues.",
      "#process .eyebrow": "AI dispatch flow",
      "#process h2": "From request to delivery, every step gets a smarter signal.",
      ".timeline article:nth-child(1) h3": "Scan",
      ".timeline article:nth-child(1) p": "Capture pickup, delivery, load type, timing, and constraints.",
      ".timeline article:nth-child(2) h3": "Predict",
      ".timeline article:nth-child(2) p": "Estimate timing, vehicle fit, route confidence, and delivery risk.",
      ".timeline article:nth-child(3) h3": "Dispatch",
      ".timeline article:nth-child(3) p": "Assign the right vehicle and keep operators aligned with live updates.",
      ".timeline article:nth-child(4) h3": "Resolve",
      ".timeline article:nth-child(4) p": "Share completion status, delivery proof, and trip performance summary.",
      "#fleet .eyebrow": "Fleet intelligence",
      "#fleet h2": "Choose vehicles with smarter utilization signals.",
      "#fleet > div:first-child p:last-child": "Choose from LCV, container, open body, trailer, and project vehicles. Each trip can include route scoring, dispatch priority, driver coordination, and loading updates.",
      ".quote .eyebrow": "AI quote builder",
      ".quote h2": "Describe the load and let the system prepare the next move.",
      ".quote-form button": "Submit Request",
      ".site-footer strong": "Mayra Transport AI",
      ".footer-col:nth-child(1) p": "AI-assisted logistics, cargo, fleet, and warehousing services for faster business movement.",
      ".footer-col:nth-child(2) h2": "Pages",
      ".footer-col:nth-child(3) h2": "Quick Help",
      ".newsletter-form h2": "Newsletter",
      ".newsletter-form p": "Get route updates, transport offers, and service news.",
      ".newsletter-form button": "Subscribe",
      ".copyright-bar p:nth-child(1)": "Copyright © 2026 Mayra Transport AI. All rights reserved.",
      ".copyright-bar p:nth-child(2)": "Company: Mayra Transport AI | Developer: Codex Demo",
      ".call-button": "☎ Call"
    },
    heroSlides: [
      {
        eyebrow: " AI route command",
        h1: "Predict routes, assign vehicles, and track cargo in real time.",
        copy: "Smart dispatch, live shipment intelligence, and risk-aware delivery planning for growing businesses.",
        primary: "Get Quote",
        secondary: "View Services",
        badges: [["24/7", "dispatch desk"], ["98%", "route accuracy"], ["35+", "vehicles"]]
      },
      {
        eyebrow: " Nationwide fleet",
        h1: "Right vehicle, right lane, right time — every trip.",
        copy: "LCV, container, open body, and trailer options with AI utilization scores and driver coordination.",
        primary: "Explore Fleet",
        secondary: "Book Vehicle",
        badges: [["LCV", "city lanes"], ["FTL", "highway"], ["ODC", "project loads"]]
      },
      {
        eyebrow: " Live tracking",
        h1: "See where your cargo is — before delays become problems.",
        copy: "Demo consignment tracking with AI status scores, ETA stability, and delivery proof signals.",
        primary: "Track Shipment",
        secondary: "Get Quote",
        badges: [["Live", "ETA updates"], ["AI", "risk score"], ["POD", "on delivery"]]
      },
      {
        eyebrow: " Part & full load",
        h1: "Shared lanes or dedicated trucks — matched to your cargo.",
        copy: "Part load pooling and full truck movement with capacity matching across Maharashtra industrial corridors.",
        primary: "Our Services",
        secondary: "How It Works",
        badges: [["LTL", "part load"], ["FTL", "dedicated"], ["1250+", "smart loads"]]
      },
      {
        eyebrow: " Warehouse hub",
        h1: "Storage, loading queues, and dispatch — under one smart roof.",
        copy: "Warehouse signals for inventory movement, loading alerts, and faster outbound dispatch planning.",
        primary: "Request Storage",
        secondary: "About Us",
        badges: [["WH", "storage"], ["Queue", "alerts"], ["24", "service zones"]]
      }
    ],
    labels: {
      "name": "Full Name",
      "phone": "Mobile Number",
      "pickup": "Pickup Address",
      "delivery": "Delivery Address",
      "details": "Load Details",
      "newsletterEmail": "Email Address"
    },
    placeholders: {
      "trackingId": "MT-2026-1088",
      "name": "Your name",
      "phone": "+91 98765 43210",
      "pickup": "Bhiwandi, warehouse road",
      "delivery": "Pune, industrial area",
      "details": "Material, weight, vehicle type, date",
      "newsletterEmail": "your@email.com"
    },
    fleet: {
      "LCV / LPT": "AI recommends LCV trucks for dense city lanes and short-distance cargo.",
      "Container": "AI recommends container trucks for protected box movement and packed goods.",
      "Open Body": "AI recommends open body trucks for industrial material and large consignments.",
      "Trailer": "AI recommends trailers for oversized, heavy, and project logistics loads."
    },
    statuses: [
      "AI score 82: booked and awaiting best-fit vehicle assignment.",
      "AI score 91: vehicle assigned with pickup call scheduled.",
      "AI score 88: cargo loaded, route is clear, ETA is stable.",
      "AI score 76: final delivery active with moderate unloading risk.",
      "AI score 96: delivered with proof of delivery available."
    ],
    emptyTracking: "Please enter a consignment ID.",
    newsletterMessage: "Thanks. Newsletter subscription saved.",
    quoteMessage: (name, pickup, delivery) => `Thanks ${name}. AI quote draft generated for ${pickup} to ${delivery}.`
  },
  HI: {
    text: {
      ".brand strong": "मायरा ट्रांसपोर्ट AI",
      ".brand small": "स्मार्ट लॉजिस्टिक्स",
      ".language-list button:nth-child(1)": "English",
      ".language-list button:nth-child(2)": "हिंदी",
      ".main-nav a:nth-child(1)": "होम",
      ".main-nav a:nth-child(2)": "सेवाएं",
      ".main-nav a:nth-child(3)": "प्रक्रिया",
      ".main-nav a:nth-child(4)": "फ्लीट",
      ".main-nav a:nth-child(5)": "संपर्क",
      ".theme-card h2": "रंग सेटिंग",
      ".theme-card p": "गोल थीम चुनें",
      ".nav-cta": "कोट पाएं",
      ".tracking-panel h2": "AI ट्रैक",
      ".tracking-panel label": "कंसाइनमेंट ID",
      "#trackResult": "AI शिपमेंट स्थिति देखने के लिए डेमो ID डालें।",
      ".ai-strip article:nth-child(1) strong": "रूट अनुमान",
      ".ai-strip article:nth-child(1) p": "देरी, टोल, ट्रैफिक और बेहतर रास्तों की पहचान करता है।",
      ".ai-strip article:nth-child(2) strong": "स्मार्ट मिलान",
      ".ai-strip article:nth-child(2) p": "कार्गो आकार, तात्कालिकता, लोकेशन और वाहन उपलब्धता को मिलाता है।",
      ".ai-strip article:nth-child(3) strong": "लाइव रिस्क स्कोर",
      ".ai-strip article:nth-child(3) p": "रूट समस्या, पिकअप देरी और अनलोडिंग जोखिम को दिखाता है।",
      ".stats article:nth-child(1) span": "AI सेवा क्षेत्र",
      ".stats article:nth-child(2) span": "स्मार्ट लोड",
      ".stats article:nth-child(3) span": "अनुमान सटीकता",
      ".stats article:nth-child(4) span": "कनेक्टेड वाहन",
      "#services .section-heading .eyebrow": "स्मार्ट सेवा श्रेणियां",
      "#services .section-heading h2": "दैनिक, प्रोजेक्ट और स्टोरेज लोड के लिए AI आधारित कार्गो प्लानिंग।",
      ".service-logo-row figure:nth-child(1) figcaption": "FTL कार्गो",
      ".service-logo-row figure:nth-child(2) figcaption": "पार्ट लोड",
      ".service-logo-row figure:nth-child(3) figcaption": "प्रोजेक्ट कार्गो",
      ".service-logo-row figure:nth-child(4) figcaption": "वेयरहाउस",
      ".service-card:nth-child(1) h3": "AI फुल ट्रक लोड",
      ".service-card:nth-child(1) p": "समय अनुमान और ऑटो डिस्पैच सुझाव के साथ समर्पित वाहन मूवमेंट।",
      ".service-card:nth-child(2) h3": "स्मार्ट पार्ट लोड",
      ".service-card:nth-child(2) p": "लेन मांग, क्षमता और डिलीवरी समय के अनुसार साझा मूवमेंट सुझाव।",
      ".service-card:nth-child(3) h3": "रिस्क-अवेयर ODC",
      ".service-card:nth-child(3) p": "भारी और बड़े कार्गो के लिए रूट बाधा और चेकपॉइंट विजिबिलिटी।",
      ".service-card:nth-child(4) h3": "वेयरहाउस संकेत",
      ".service-card:nth-child(4) p": "स्टोरेज, लोडिंग और डिस्पैच में क्यू अलर्ट और इन्वेंटरी संकेत।",
      "#process .eyebrow": "AI डिस्पैच फ्लो",
      "#process h2": "रिक्वेस्ट से डिलीवरी तक हर कदम पर स्मार्ट संकेत।",
      ".timeline article:nth-child(1) h3": "स्कैन",
      ".timeline article:nth-child(1) p": "पिकअप, डिलीवरी, लोड प्रकार, समय और जरूरतें कैप्चर करें।",
      ".timeline article:nth-child(2) h3": "अनुमान",
      ".timeline article:nth-child(2) p": "समय, वाहन फिट, रूट भरोसा और डिलीवरी जोखिम का अनुमान लगाएं।",
      ".timeline article:nth-child(3) h3": "डिस्पैच",
      ".timeline article:nth-child(3) p": "सही वाहन असाइन करें और ऑपरेटर को लाइव अपडेट दें।",
      ".timeline article:nth-child(4) h3": "पूरा करें",
      ".timeline article:nth-child(4) p": "पूर्ण स्थिति, डिलीवरी प्रूफ और ट्रिप रिपोर्ट शेयर करें।",
      "#fleet .eyebrow": "फ्लीट इंटेलिजेंस",
      "#fleet h2": "बेहतर उपयोग संकेतों के साथ वाहन चुनें।",
      "#fleet > div:first-child p:last-child": "LCV, कंटेनर, ओपन बॉडी, ट्रेलर और प्रोजेक्ट वाहन चुनें। हर ट्रिप में रूट स्कोर, डिस्पैच प्राथमिकता, ड्राइवर समन्वय और लोडिंग अपडेट शामिल हो सकते हैं।",
      ".quote .eyebrow": "AI कोट बिल्डर",
      ".quote h2": "लोड की जानकारी दें और सिस्टम अगला मूव तैयार करे।",
      ".quote-form button": "रिक्वेस्ट भेजें",
      ".site-footer strong": "मायरा ट्रांसपोर्ट AI",
      ".footer-col:nth-child(1) p": "तेज बिजनेस मूवमेंट के लिए AI आधारित लॉजिस्टिक्स, कार्गो, फ्लीट और वेयरहाउस सेवाएं।",
      ".footer-col:nth-child(2) h2": "पेज",
      ".footer-col:nth-child(3) h2": "त्वरित मदद",
      ".newsletter-form h2": "न्यूजलेटर",
      ".newsletter-form p": "रूट अपडेट, ट्रांसपोर्ट ऑफर और सेवा समाचार पाएं।",
      ".newsletter-form button": "सब्सक्राइब",
      ".copyright-bar p:nth-child(1)": "कॉपीराइट © 2026 मायरा ट्रांसपोर्ट AI. सर्वाधिकार सुरक्षित।",
      ".copyright-bar p:nth-child(2)": "कंपनी: मायरा ट्रांसपोर्ट AI | डेवलपर: Codex Demo",
      ".call-button": "☎ कॉल"
    },
    heroSlides: [
      {
        eyebrow: " AI रूट कमांड",
        h1: "रूट का अनुमान लगाएं, वाहन असाइन करें, और कार्गो को रियल टाइम में ट्रैक करें।",
        copy: "स्मार्ट डिस्पैच, लाइव शिपमेंट जानकारी और सुरक्षित डिलीवरी प्लानिंग।",
        primary: "कोट पाएं",
        secondary: "सेवाएं देखें",
        badges: [["24/7", "डिस्पैच"], ["98%", "सटीकता"], ["35+", "वाहन"]]
      },
      {
        eyebrow: " राष्ट्रव्यापी फ्लीट",
        h1: "सही वाहन, सही लेन, सही समय — हर ट्रिप पर।",
        copy: "LCV, कंटेनर, ओपन बॉडी और ट्रेलर — AI उपयोग स्कोर के साथ।",
        primary: "फ्लीट देखें",
        secondary: "वाहन बुक करें",
        badges: [["LCV", "शहर रूट"], ["FTL", "हाइवे"], ["ODC", "प्रोजेक्ट"]]
      },
      {
        eyebrow: " लाइव ट्रैकिंग",
        h1: "अपना कार्गो देखें — देरी बढ़ने से पहले।",
        copy: "AI स्टेटस स्कोर, स्थिर ETA और डिलीवरी प्रूफ संकेतों के साथ डेमो ट्रैकिंग।",
        primary: "शिपमेंट ट्रैक",
        secondary: "कोट पाएं",
        badges: [["लाइव", "ETA"], ["AI", "रिस्क"], ["POD", "डिलीवरी"]]
      },
      {
        eyebrow: " पार्ट और फुल लोड",
        h1: "शेयर्ड लेन या समर्पित ट्रक — आपके कार्गो के अनुसार।",
        copy: "महाराष्ट्र औद्योगिक कॉरिडोर में पार्ट लोड और फुल ट्रक मूवमेंट।",
        primary: "हमारी सेवाएं",
        secondary: "प्रक्रिया",
        badges: [["LTL", "पार्ट"], ["FTL", "डेडिकेटेड"], ["1250+", "लोड"]]
      },
      {
        eyebrow: " वेयरहाउस हब",
        h1: "स्टोरेज, लोडिंग क्यू और डिस्पैच — एक स्मार्ट छत के नीचे।",
        copy: "इन्वेंटरी मूवमेंट, लोडिंग अलर्ट और तेज आउटबाउंड प्लानिंग।",
        primary: "स्टोरेज अनुरोध",
        secondary: "हमारे बारे में",
        badges: [["WH", "स्टोरेज"], ["क्यू", "अलर्ट"], ["24", "ज़ोन"]]
      }
    ],
    labels: {
      "name": "पूरा नाम",
      "phone": "मोबाइल नंबर",
      "pickup": "पिकअप पता",
      "delivery": "डिलीवरी पता",
      "details": "लोड विवरण",
      "newsletterEmail": "ईमेल पता"
    },
    placeholders: {
      "trackingId": "MT-2026-1088",
      "name": "आपका नाम",
      "phone": "+91 98765 43210",
      "pickup": "भिवंडी, वेयरहाउस रोड",
      "delivery": "पुणे, इंडस्ट्रियल एरिया",
      "details": "मटेरियल, वजन, वाहन प्रकार, तारीख",
      "newsletterEmail": "your@email.com"
    },
    fleet: {
      "LCV / LPT": "AI शहर के छोटे रूट और कम दूरी के कार्गो के लिए LCV ट्रक सुझाता है।",
      "Container": "AI सुरक्षित पैक्ड माल के लिए कंटेनर ट्रक सुझाता है।",
      "Open Body": "AI बड़े औद्योगिक सामान के लिए ओपन बॉडी ट्रक सुझाता है।",
      "Trailer": "AI भारी और प्रोजेक्ट लॉजिस्टिक्स लोड के लिए ट्रेलर सुझाता है।"
    },
    statuses: [
      "AI स्कोर 82: बुक हो गया है और सही वाहन असाइनमेंट बाकी है।",
      "AI स्कोर 91: वाहन असाइन हो गया है, पिकअप कॉल शेड्यूल है।",
      "AI स्कोर 88: कार्गो लोड हो गया है, रूट साफ है और ETA स्थिर है।",
      "AI स्कोर 76: फाइनल डिलीवरी चालू है, अनलोडिंग जोखिम मध्यम है।",
      "AI स्कोर 96: डिलीवर हो गया है, डिलीवरी प्रूफ उपलब्ध है।"
    ],
    emptyTracking: "कृपया कंसाइनमेंट ID डालें।",
    newsletterMessage: "धन्यवाद. न्यूजलेटर सब्सक्रिप्शन सेव हो गया है।",
    quoteMessage: (name, pickup, delivery) => `धन्यवाद ${name}. ${pickup} से ${delivery} के लिए AI कोट ड्राफ्ट तैयार है।`
  }
};
let currentLanguage = "EN";

const savedTheme = localStorage.getItem("mayra-theme") || "fresh";
if (themePanel) applyTheme(savedTheme);

if (themeToggle && themePanel) {
  themeToggle.addEventListener("click", () => {
    const isOpen = themePanel.classList.toggle("open");
    themeToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll(".swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => {
    applyTheme(swatch.dataset.theme);
    localStorage.setItem("mayra-theme", swatch.dataset.theme);
  });
});

const savedLanguage = localStorage.getItem("mayra-language") || "EN";
setLanguage(savedLanguage);

if (languageToggle && languageList) {
  languageToggle.addEventListener("click", () => {
    const isOpen = languageList.classList.toggle("open");
    languageToggle.setAttribute("aria-expanded", String(isOpen));
  });

  languageList.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.language);
      localStorage.setItem("mayra-language", button.dataset.language);
      languageList.classList.remove("open");
      languageToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setLanguage(language) {
  const dictionary = translations[language] || translations.EN;
  currentLanguage = language;
  if (languageToggle) languageToggle.querySelector("span").textContent = language;
  document.documentElement.lang = language === "HI" ? "hi" : "en";

  Object.entries(dictionary.text).forEach(([selector, value]) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  });

  if (dictionary.tailText) {
    Object.entries(dictionary.tailText).forEach(([selector, value]) => {
      const element = document.querySelector(selector);
      if (element && element.childNodes.length > 1) {
        element.childNodes[element.childNodes.length - 1].nodeValue = value;
      }
    });
  }

  updateHeroSlides(language);

  Object.entries(dictionary.labels).forEach(([name, value]) => {
    const field = document.querySelector(`[name="${name}"]`);
    const label = field?.closest("label");
    if (label && label.firstChild) label.firstChild.nodeValue = `${value}\n            `;
  });

  Object.entries(dictionary.placeholders).forEach(([name, value]) => {
    const field = document.querySelector(`[name="${name}"], #${name}`);
    if (field) field.placeholder = value;
  });

  document.querySelectorAll(".fleet-option").forEach((button) => {
    button.dataset.fleet = dictionary.fleet[button.textContent.trim()];
  });

  const activeFleet = document.querySelector(".fleet-option.active");
  if (activeFleet) document.querySelector("#fleetNote").textContent = activeFleet.dataset.fleet;

  updateWhatsAppButton(language);

  const callButton = document.querySelector(".call-button");
  if (callButton) callButton.innerHTML = language === "HI" ? "<span>☎</span> कॉल" : "<span>☎</span> Call";
}

function updateWhatsAppButton(language) {
  const whatsappButton = document.querySelector(".whatsapp-button");
  if (!whatsappButton) return;
  const label = language === "HI" ? "व्हाट्सऐप" : "WhatsApp";
  whatsappButton.innerHTML = `${WA_ICON}<span class="wa-label">${label}</span>`;
}

function updateScrollButtons() {
  if (!scrollTopButton || !scrollDownButton) return;

  const scrollY = window.scrollY;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const delta = scrollY - lastScrollY;
  const atTop = scrollY < 60;
  const atBottom = scrollY >= maxScroll - 60;

  let showUp = scrollTopButton.classList.contains("is-visible");
  let showDown = scrollDownButton.classList.contains("is-visible");

  if (delta > 4 && !atBottom) {
    showUp = true;
    showDown = false;
  } else if (delta < -4 && !atTop) {
    showDown = true;
    showUp = false;
  }

  if (atTop) {
    showUp = false;
  }

  if (atBottom) {
    showDown = false;
  }

  scrollTopButton.classList.toggle("is-visible", showUp);
  scrollTopButton.hidden = !showUp;
  scrollDownButton.classList.toggle("is-visible", showDown);
  scrollDownButton.hidden = !showDown;

  lastScrollY = scrollY;
}

if (scrollTopButton && scrollDownButton) {
  window.addEventListener("scroll", updateScrollButtons, { passive: true });
  updateScrollButtons();

  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  scrollDownButton.addEventListener("click", () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth"
    });
  });
}

function applyTheme(theme) {
  document.body.classList.remove(...THEME_CLASSES);

  if (theme !== "fresh") {
    document.body.classList.add(`theme-${theme}`);
  }

  document.querySelectorAll(".swatch").forEach((swatch) => {
    swatch.classList.toggle("active", swatch.dataset.theme === theme);
  });
}

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const trackingForm = document.querySelector("#trackingForm");
const trackResult = document.querySelector("#trackResult");

if (trackingForm && trackResult) {
  trackingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = new FormData(trackingForm).get("trackingId").trim();

    if (!value) {
      trackResult.textContent = translations[currentLanguage].emptyTracking;
      trackResult.style.color = "#c83c21";
      return;
    }

    const statuses = translations[currentLanguage].statuses;
    const status = statuses[Math.abs(hashCode(value)) % statuses.length];
    trackResult.textContent = `${value.toUpperCase()}: ${status}`;
    trackResult.style.color = "#0f8f72";
  });
}

document.querySelectorAll(".fleet-option").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".fleet-option").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const fleetNote = document.querySelector("#fleetNote");
    if (fleetNote) fleetNote.textContent = button.dataset.fleet;
  });
});

const quoteForm = document.querySelector("#quoteForm");
const formMessage = document.querySelector("#formMessage");

if (quoteForm) {
  const quoteParams = new URLSearchParams(window.location.search);

  ["name", "phone", "pickup", "delivery"].forEach((field) => {
    const value = quoteParams.get(field);
    const input = quoteForm.elements[field];

    if (value && input) {
      input.value = value;
    }
  });

  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(quoteForm);
    const name = data.get("name").trim();
    const pickup = data.get("pickup").trim();
    const delivery = data.get("delivery").trim();

    if (formMessage) {
      formMessage.textContent = translations[currentLanguage].quoteMessage(name, pickup, delivery);
    }
    quoteForm.reset();
  });
}

if (newsletterForm && newsletterMessage) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    newsletterMessage.textContent = translations[currentLanguage].newsletterMessage;
    newsletterForm.reset();
  });
}

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const target = Number(entry.target.dataset.count);
    const suffix = target === 98 ? "%" : "+";
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 55));

    const timer = setInterval(() => {
      current = Math.min(target, current + step);
      entry.target.textContent = `${current}${suffix}`;

      if (current >= target) {
        clearInterval(timer);
      }
    }, 24);

    observer.unobserve(entry.target);
  });
}, { threshold: 0.35 });

counters.forEach((counter) => counterObserver.observe(counter));

function hashCode(text) {
  return text.split("").reduce((hash, char) => {
    return ((hash << 5) - hash) + char.charCodeAt(0);
  }, 0);
}

function updateHeroSlides(language) {
  const slides = translations[language]?.heroSlides;
  if (!slides) return;

  document.querySelectorAll(".hero-text").forEach((panel, index) => {
    const data = slides[index];
    if (!data) return;

    const eyebrow = panel.querySelector(".eyebrow");
    const h1 = panel.querySelector("h1");
    const copy = panel.querySelector(".hero-copy");
    const primary = panel.querySelector(".hero-actions .primary");
    const secondary = panel.querySelector(".hero-actions .secondary");
    const badgeItems = panel.querySelectorAll(".hero-badges li");

    if (eyebrow && eyebrow.childNodes.length > 1) {
      eyebrow.childNodes[eyebrow.childNodes.length - 1].nodeValue = data.eyebrow;
    }
    if (h1) h1.textContent = data.h1;
    if (copy) copy.textContent = data.copy;
    if (primary) primary.textContent = data.primary;
    if (secondary) secondary.textContent = data.secondary;

    badgeItems.forEach((item, badgeIndex) => {
      const badge = data.badges[badgeIndex];
      if (!badge) return;
      item.innerHTML = `<strong>${badge[0]}</strong> ${badge[1]}`;
    });
  });
}

function initHeroSlider() {
  const slider = document.querySelector("#heroSlider");
  if (!slider) return;

  const bgSlides = slider.querySelectorAll(".hero-slide");
  const textSlides = slider.querySelectorAll(".hero-text");
  const dots = slider.querySelectorAll(".hero-dot");
  const prevBtn = slider.querySelector(".hero-prev");
  const nextBtn = slider.querySelector(".hero-next");
  const progressBar = slider.querySelector(".hero-progress-bar");
  const currentEl = document.querySelector("#heroCurrent");
  const total = bgSlides.length;
  const intervalMs = 5500;
  let current = 0;
  let timer = null;
  let progressTimer = null;
  let progressStart = 0;

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function resetProgress() {
    if (!progressBar) return;
    progressBar.style.width = "0%";
    progressStart = Date.now();
    clearInterval(progressTimer);
    progressTimer = setInterval(() => {
      const elapsed = Date.now() - progressStart;
      const pct = Math.min(100, (elapsed / intervalMs) * 100);
      progressBar.style.width = `${pct}%`;
      if (pct >= 100) clearInterval(progressTimer);
    }, 50);
  }

  function goTo(index) {
    current = (index + total) % total;

    bgSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
      slide.classList.remove("is-kenburns");
    });

    const activeBg = bgSlides[current];
    if (activeBg) {
      requestAnimationFrame(() => activeBg.classList.add("is-kenburns"));
    }

    textSlides.forEach((text, i) => text.classList.toggle("is-active", i === current));

    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === current);
      dot.setAttribute("aria-selected", i === current ? "true" : "false");
    });

    if (currentEl) currentEl.textContent = pad(current + 1);
    resetProgress();
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function startAutoplay() {
    clearInterval(timer);
    timer = setInterval(next, intervalMs);
    resetProgress();
  }

  function stopAutoplay() {
    clearInterval(timer);
    clearInterval(progressTimer);
  }

  prevBtn?.addEventListener("click", () => {
    prev();
    startAutoplay();
  });

  nextBtn?.addEventListener("click", () => {
    next();
    startAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goTo(Number(dot.dataset.slide));
      startAutoplay();
    });
  });

  slider.addEventListener("mouseenter", stopAutoplay);
  slider.addEventListener("mouseleave", startAutoplay);

  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      next();
      startAutoplay();
    }
    if (event.key === "ArrowLeft") {
      prev();
      startAutoplay();
    }
  });

  goTo(0);

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    startAutoplay();
  }
}

initHeroSlider();
