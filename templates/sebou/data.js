// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Sebou': knock the mortar 7 times to hear the name -> stamp the baby's footprints -> open the sebou bag and the invitation.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  look: "sky",                   // sky | mint | sailor | blush | lilac | peach  (colours and fonts; ?look= previews another)
  lang: "ar", dir: "rtl",
  title: "سبوع يوسف 👶",
  sounds: true,                    // soft effects: brass knocks, stamp, rustle (no music). false = silent
  audio: "",                       // optional: "track.mp3" in this folder
  gender: "boy",                   // "boy" (baby blue) or "girl" (baby pink)

  intro: "وصل الغالي! بس اسمه لسه سر..",
  name: "يوسف",
  meaning: "على اسم سيدنا يوسف، ربنا يرزقه جماله وصبره",
  parents: "ابن سلمى وكريم",

  born: {                          // the birth card. Remove a line to hide it.
    day: "الجمعة ٥ فبراير ٢٠٢٧",
    time: "٣:٢٠ الفجر",
    weight: "٣٫٢ كيلو",
    length: "٥٠ سم"
  },
  duaa: "اللهم بارك فيه، واجعله من عبادك الصالحين، وقُرّة عين لأهله",

  invite: {
    title: "مستنيينكم في السبوع",
    dateText: "الجمعة ١٢ فبراير، الساعة ٦ المغرب",
    date: "2027-02-12T18:00:00",
    place: "بيت جدو، مدينة نصر",
    map: "https://maps.google.com/?q=Nasr+City+Cairo"
  },
  rsvp: {
    whatsapp: "201000000000",      // country code without +. Leave "" to hide the reply.
    max: 8,
    message: "جايين السبوع إن شاء الله 🤍 - {name} ({n})"
  },
  from: "سلمى وكريم"
};
