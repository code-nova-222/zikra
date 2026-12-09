// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Eid: pull down the Eid banner -> eat the kahk, each bite a wish -> shake the eidiya envelope.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  look: "mint",                  // mint | sunny | rose | lavender  (colours and fonts; ?look= previews another)
  lang: "ar", dir: "rtl",
  title: "عيد سعيد 🎉",
  sounds: true,                    // soft effects: banner, crunch, coins (no music). false = silent
  audio: "",                       // optional: "track.mp3" in this folder

  to: "ياسمين",
  banner: "عيد سعيد",
  greeting: "كل سنة وإنتي طيبة يا ياسمين",

  // the kahk plate: each cookie hides a wish
  kahk: [
    "عيد مليان ضحك ولمّة",
    "سنة كلها فرح وراحة بال",
    "ربنا يحققلك كل اللي في بالك",
    "تفضلي منوّرة البيت",
    "وكحكة كمان عشان العيد ميكملش من غيرها 😋",
    "يتقبّل منك صيامك وقيامك"
  ],

  eidiya: {
    amount: 500,                   // the counter climbs to this number
    currency: "جنيه",
    note: "عيديتك وصلت! اشتري بيها حاجة تفرّحك 💸"
  },

  gathering: {                     // optional: leave whatsapp "" to hide the reply button
    text: "ومستنيينك على غدا العيد عند تيتا، تاني يوم الساعة ٢",
    whatsapp: "201000000000",
    message: "جاية غدا العيد 🎉 - {name}"
  },
  from: "خالو أحمد"
};
