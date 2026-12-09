// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Engagement: "The garden". Hold the watering can until the seed grows into flowers -> one bud per memory ->
// pluck the daisy (the last petal says yes) -> the party invitation with countdown and RSVP.
// Photos: put them in this folder and write photo:"photo1.jpg". Leave photo empty to show the emoji.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "خطوبة منى وكريم 🌷",
  sounds: true,                    // soft effects: water, pops, paper (no music). false = silent

  her: "منى",
  him: "كريم",
  seed: "كل حكاية حلوة بتبدأ ببذرة صغيرة…",
  bloomLine: "وكبرت لحد ما بقت جنينة 🌷",

  memoriesTitle: "وردة لكل ذكرى",
  memories: [
    { photo: "", emoji: "☕", text: "أول قهوة سوا.. اتأخر نص ساعة وجاب ورد عشان يتصالح" },
    { photo: "", emoji: "📚", text: "اكتشفنا إن إحنا الاتنين بنحب نفس الكتاب" },
    { photo: "", emoji: "🌊", text: "إسكندرية، وأول صورة سوا قدّام البحر" },
    { photo: "", emoji: "💍", text: "وفي يوم عادي جدًا.. طلب إيدها" }
  ],

  daisyTitle: "بيحبها ولا بيحبها أكتر؟",
  petals: 7,                       // how many petals to pluck
  sayA: "بيحبها 🤍",
  sayB: "بيحبها أكتر 💗",
  lastPetal: "وقالت أيوه! 💍",

  party: {
    title: "مستنيينكم في الخطوبة",
    date: "2027-06-03T20:00:00",
    dateText: "الخميس ٣ يونيو ٢٠٢٧ · ٨ مساءً",
    venue: "نادي الجزيرة، الزمالك",
    map: "https://maps.google.com/?q=Gezira+Club"
  },
  rsvp: {
    whatsapp: "201000000000",      // country code without +. Leave "" to hide the RSVP.
    max: 6,
    message: "تأكيد حضور خطوبة منى وكريم 💍\nالاسم: {name}\nعدد الأفراد: {n}"
  },
  thanks: "هتنوّرونا! 🤍"
};
