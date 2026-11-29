// ====== EDIT THESE VALUES ONLY ======
export default {
  brand: "Zikra",
  whatsapp: "201019288208",      // your WhatsApp number, country code first, no + or spaces
  instapayLink: "https://ipn.eg/S/yourname/instapay/XXXXXX", // your InstaPay payment link
  prices: {
    standard: 150,   // delivered within 48 hours
    fast: 250        // delivered within 24 hours
  },
  // The order here is the order of the gallery, the marquee and the order-form list.
  // To add a template: add it here AND to TPL in src/i18n.js.
  templates: [
    { id: "ramadan", path: "templates/ramadan/index.html" },
    { id: "eid", path: "templates/eid/index.html" },
    { id: "birthday", path: "templates/birthday/index.html" },
    { id: "engagement", path: "templates/engagement/index.html" },
    { id: "wedding", path: "templates/wedding/index.html" },
    { id: "anniversary", path: "templates/anniversary/index.html" },
    { id: "justbecause", path: "templates/justbecause/index.html" },
    { id: "sorry", path: "templates/sorry/index.html" },
    { id: "mothersday", path: "templates/mothersday/index.html" },
    { id: "sebou", path: "templates/sebou/index.html" },
    { id: "graduation", path: "templates/graduation/index.html" },
    { id: "thanaweya", path: "templates/thanaweya/index.html" },
    { id: "custom", path: "templates/custom/index.html" }
  ]
};
