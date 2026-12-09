// ====== EDIT THESE VALUES ONLY ======
export default {
  brand: "Zikra",
  whatsapp: "201019288208",      // your WhatsApp number, country code first, no + or spaces
  instapayLink: "https://ipn.eg/S/nader.mohamed98/instapay/9asENQ", // your InstaPay payment link
  prices: {
    standard: 200,   // delivered within 2 days
    fast: 300        // delivered within 1 day
  },
  // Every template that exists. The order here is the order of the "start from an example" list in the order form.
  // To add a template: add it here, to TPL in src/i18n.js, and to a style in src/catalog.js (that is where the examples gallery gets it).
  templates: [
    { id: "ramadan", path: "templates/ramadan/index.html" },
    { id: "eid", path: "templates/eid/index.html" },
    { id: "birthday", path: "templates/birthday/index.html" },
    { id: "engagement", path: "templates/engagement/index.html" },
    { id: "wedding", path: "templates/wedding/index.html" },
    { id: "monsters", path: "templates/monsters/index.html" },
    { id: "career", path: "templates/career/index.html" },
    { id: "anniversary", path: "templates/anniversary/index.html" },
    { id: "justbecause", path: "templates/justbecause/index.html" },
    { id: "sorry", path: "templates/sorry/index.html" },
    { id: "mothersday", path: "templates/mothersday/index.html" },
    { id: "sebou", path: "templates/sebou/index.html" },
    { id: "graduation", path: "templates/graduation/index.html" },
    { id: "thanaweya", path: "templates/thanaweya/index.html" },
    { id: "custom", path: "templates/custom/index.html" },
    { id: "space", path: "templates/space/index.html" },
    { id: "sea", path: "templates/sea/index.html" },
    { id: "garden", path: "templates/garden/index.html" },
    { id: "katbkitab", path: "templates/katbkitab/index.html" },
    { id: "palace", path: "templates/palace/index.html" },
    { id: "arcade", path: "templates/arcade/index.html" },
    { id: "boarding", path: "templates/boarding/index.html" },
    { id: "stadium", path: "templates/stadium/index.html" },
    { id: "fawazeer", path: "templates/fawazeer/index.html" },
    { id: "funfair", path: "templates/funfair/index.html" },
    { id: "cinema", path: "templates/cinema/index.html" },
    { id: "jar", path: "templates/jar/index.html" },
    { id: "mend", path: "templates/mend/index.html" },
    { id: "scrapbook", path: "templates/scrapbook/index.html" },
    { id: "recipe", path: "templates/recipe/index.html" }
  ]
};
