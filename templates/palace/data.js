// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Engagement: "The mashrabiya". Carved wooden shutters open like doors -> a moonlit courtyard with a fountain and tiles
// that turn over to show a memory each -> turn four zellige tiles until the star is whole and the date appears ->
// the invitation with countdown and RSVP.
// Photos: put them in this folder and write photo:"photo1.jpg". Leave photo empty to show the emoji.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "خطوبة منى وكريم ✨",
  sounds: true,                    // soft effects: wooden shutters, water, tiles (no music). false = silent

  her: "منى",
  him: "كريم",
  kicker: "بكل الحب ندعوكم لخطوبة",

  tilesTitle: "كل بلاطة فيها ذكرى",
  tiles: [                         // 2, 4 or 6 work best
    { photo: "", emoji: "☕", text: "أول قهوة" },
    { photo: "", emoji: "📚", text: "نفس الكتاب المفضل" },
    { photo: "", emoji: "🌊", text: "أول صورة سوا" },
    { photo: "", emoji: "💍", text: "ويوم ما طلب إيدها" }
  ],

  puzzleTitle: "لف البلاطات لحد ما النجمة تكمل",
  puzzleReveal: "الخميس ٣ يونيو ٢٠٢٧",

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
