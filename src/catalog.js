/* The examples gallery: occasion → style → examples.
   The visitor picks an occasion, then a style, then sees the style's examples in a slider.
   The first example of a style is its main one (shown in the middle first).
   - tpl: a template id from config.js
   - q:   optional query string, e.g. "?job=engineer" to show another look of the same template
   - tag: optional short label shown above the name, e.g. the job */
export const CATALOG = [
  // Every style holds designs that differ in idea, not only in colour. Wedding romantic and career keep their looks.
  { id: "wedding", e: "💍", name: { ar: "جواز", en: "Wedding" }, styles: [
    { id: "romantic", name: { ar: "رومانسي", en: "Romantic" }, items: [
      { tpl: "wedding", q: "?look=emerald", tag: { ar: "زمردي ودهبي", en: "Emerald & gold" } },
      { tpl: "wedding", q: "?look=blush", tag: { ar: "وردي وروز جولد", en: "Blush & rose gold" } },
      { tpl: "wedding", q: "?look=midnight", tag: { ar: "كحلي وهلال", en: "Midnight & crescent" } },
      { tpl: "wedding", q: "?look=ivory", tag: { ar: "عاجي وزيتوني", en: "Ivory & olive" } },
    ] },
    { id: "cartoon", name: { ar: "كارتون", en: "Cartoon" }, items: [
      { tpl: "monsters", q: "?look=monster", tag: { ar: "وحش طيب", en: "Friendly monster" } },
      { tpl: "space", tag: { ar: "رواد فضاء", en: "Astronauts" } },
      { tpl: "sea", tag: { ar: "تحت البحر", en: "Under the sea" } },
    ] },
    { id: "career", name: { ar: "بهوية الشغل", en: "Their job" }, items: [
      { tpl: "career", q: "?job=programmer", tag: { ar: "مبرمج", en: "Programmer" } },
      { tpl: "career", q: "?job=engineer", tag: { ar: "مهندس", en: "Engineer" } },
      { tpl: "career", q: "?job=officer", tag: { ar: "ظابط", en: "Officer" } },
      { tpl: "career", q: "?job=doctor", tag: { ar: "دكتور", en: "Doctor" } },
    ] },
  ] },
  { id: "engagement", e: "💐", name: { ar: "خطوبة وكتب كتاب", en: "Engagement" }, styles: [
    { id: "romantic", name: { ar: "رومانسي", en: "Romantic" }, items: [
      { tpl: "engagement", q: "?look=rose", tag: { ar: "علبة الدبلة", en: "The ring box" } },
      { tpl: "garden", tag: { ar: "جنينة بتطرح", en: "A garden that blooms" } },
    ] },
    { id: "classic", name: { ar: "كلاسيكي", en: "Classic" }, items: [
      { tpl: "katbkitab", tag: { ar: "العقد والتوقيع", en: "The contract" } },
      { tpl: "palace", tag: { ar: "مشربية", en: "Mashrabiya" } },
    ] },
  ] },
  // عيد ميلاد: no states, two different designs.
  { id: "birthday", e: "🎂", name: { ar: "عيد ميلاد", en: "Birthday" }, styles: [
    { id: "all", name: { ar: "عيد ميلاد", en: "Birthday" }, items: [
      { tpl: "birthday", q: "?look=party", tag: { ar: "أوضة ضلمة وتورتة", en: "Dark room & cake" } },
      { tpl: "arcade", tag: { ar: "أركيد", en: "Arcade" } },
    ] },
  ] },
  { id: "baby", e: "👶", name: { ar: "سبوع", en: "Newborn" }, styles: [
    { id: "boy", name: { ar: "ولد", en: "Boy" }, items: [
      { tpl: "sebou", q: "?look=sky" },
    ] },
    { id: "girl", name: { ar: "بنت", en: "Girl" }, items: [
      { tpl: "sebou", q: "?look=blush" },
    ] },
  ] },
  { id: "success", e: "🎓", name: { ar: "نجاح", en: "Success" }, styles: [
    { id: "grad", name: { ar: "تخرج", en: "Graduation" }, items: [
      { tpl: "graduation", q: "?look=navy", tag: { ar: "شهادة وكاب", en: "Diploma & cap" } },
      { tpl: "boarding", tag: { ar: "تذكرة طيارة", en: "Boarding pass" } },
    ] },
    { id: "results", name: { ar: "نتيجة الثانوية", en: "Exam results" }, items: [
      { tpl: "thanaweya", q: "?look=notebook", tag: { ar: "بيان يتكشط", en: "Scratch the slip" } },
      { tpl: "stadium", tag: { ar: "ماتش كورة", en: "Football match" } },
    ] },
  ] },
  { id: "seasons", e: "🌙", name: { ar: "رمضان والعيد", en: "Ramadan & Eid" }, styles: [
    { id: "ramadan", name: { ar: "رمضان", en: "Ramadan" }, items: [
      { tpl: "ramadan", q: "?look=night", tag: { ar: "فانوس ومدفع", en: "Lantern & cannon" } },
      { tpl: "fawazeer", tag: { ar: "فوازير وألعاب", en: "Riddles & games" } },
    ] },
    { id: "eid", name: { ar: "عيد", en: "Eid" }, items: [
      { tpl: "eid", q: "?look=mint", tag: { ar: "كحك وعيدية", en: "Kahk & eidiya" } },
      { tpl: "funfair", tag: { ar: "ملاهي", en: "Funfair" } },
    ] },
  ] },
  { id: "love", e: "💞", name: { ar: "حب واعتذار", en: "Love & sorry" }, styles: [
    { id: "anniversary", name: { ar: "ذكرى سنوية", en: "Anniversary" }, items: [
      { tpl: "anniversary", q: "?look=night", tag: { ar: "نجوم وفانوس", en: "Stars & lantern" } },
      { tpl: "cinema", tag: { ar: "فيلمنا", en: "Our film" } },
    ] },
    { id: "justbecause", name: { ar: "من غير مناسبة", en: "Just because" }, items: [
      { tpl: "justbecause", q: "?look=pastel", tag: { ar: "ورق لاصق وكوبون", en: "Notes & coupon" } },
      { tpl: "jar", tag: { ar: "برطمان الأسباب", en: "The jar" } },
    ] },
    { id: "sorry", name: { ar: "صلح", en: "Making up" }, items: [
      { tpl: "sorry", q: "?look=rain", tag: { ar: "تحت المطر", en: "In the rain" } },
      { tpl: "mend", tag: { ar: "نصلّحها بالدهب", en: "Mend with gold" } },
    ] },
  ] },
  { id: "other", e: "✨", name: { ar: "أي مناسبة", en: "Anything else" }, styles: [
    { id: "any", name: { ar: "على مزاجك", en: "Your way" }, items: [
      { tpl: "custom", q: "?look=sage", tag: { ar: "كارت بيتفتح", en: "Pop-up card" } },
      { tpl: "scrapbook", tag: { ar: "دفتر ذكريات", en: "Scrapbook" } },
    ] },
    { id: "mom", name: { ar: "عيد الأم", en: "Mother's Day" }, items: [
      { tpl: "mothersday", q: "?look=linen", tag: { ar: "باقة ورد", en: "A bouquet" } },
      { tpl: "recipe", tag: { ar: "وصفة ماما", en: "Mum's recipe" } },
    ] },
  ] },
];
