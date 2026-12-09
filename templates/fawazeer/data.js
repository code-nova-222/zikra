// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Ramadan: "Fawazeer". Find the crescent in the dark sky (your finger is a telescope) -> fawazeer: every right answer lights
// a lantern -> beat the musaharati's drum and the windows wake up -> spin the wheel of good deeds -> a greeting and an
// optional iftar invitation. English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "رمضان كريم 🌙",
  subtitle: "من عيلة أبو العلا لكل حبايبنا",
  sounds: true,                    // effects: chimes, coins, the drum, the wheel (no music). false = silent

  riddles: [                       // answer = the number of the right option, counting from 0
    { q: "حاجة بتصحّيك من غير منبّه، وبتلف الشارع بطبلة. هي إيه؟", options: ["المدفع", "المسحراتي", "الفانوس"], answer: 1, say: "المسحراتي! اصحى يا نايم 🥁" },
    { q: "أول حاجة بنفطر عليها، سُنّة وحلوة", options: ["التمر", "الكنافة", "العرقسوس"], answer: 0, say: "التمر، والمية بعده 🌴" },
    { q: "بيضرب مرة واحدة، والكل بيستناه", options: ["المسحراتي", "الجرس", "مدفع الإفطار"], answer: 2, say: "مدفع الإفطار.. بوووم 💥" }
  ],

  sohourLine: "الحارة كلها صحيت على السحور 🌙",

  deeds: [                         // the wheel of good deeds (4 to 8)
    { icon: "📞", text: "النهارده: كلّم حد وحشك من زمان" },
    { icon: "🍲", text: "النهارده: شارك فطارك مع حد" },
    { icon: "📖", text: "النهارده: اقرا جزء بهدوء" },
    { icon: "🤲", text: "النهارده: ادعي لحد من غير ما يعرف" },
    { icon: "😊", text: "النهارده: ابتسم في وش كل اللي تقابلهم" },
    { icon: "💧", text: "النهارده: اسقي عطشان أو اطعم قطة" }
  ],

  greeting: "رمضان كريم، وكل سنة وانتو طيبين",
  from: "عيلة أبو العلا 🤍",

  iftar: {                         // optional: delete it to hide
    title: "فطارنا السنوي سوا",
    date: "2027-02-20T17:45:00",
    dateText: "السبت ٢٠ فبراير · على المغرب",
    venue: "بيت العيلة، مصر الجديدة",
    map: "https://maps.google.com/?q=Heliopolis"
  },
  rsvp: { whatsapp: "201000000000", max: 8, message: "جايين الفطار 🌙\nالاسم: {name}\nالعدد: {n}" },
  reply: { whatsapp: "", message: "" }
};
