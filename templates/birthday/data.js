// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Birthday: a dark room and a light switch -> SURPRISE -> blow out the candles -> pop the wish balloons -> pull the gift ribbon.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  look: "party",                 // party | tropical | candy | noir | champagne | velvet  (colours and fonts; ?look= previews another)
  lang: "ar", dir: "rtl",
  title: "عيد ميلاد سارة 🎂",
  sounds: true,                    // effects: switch, party popper, puffs, balloon pops (no music). false = silent
  audio: "",                       // optional: "track.mp3" in this folder, starts when the lights come on

  name: "سارة",
  age: 27,                         // shown as number candles on the cake
  dark: "مين اللي طفّى النور؟ 🤫",
  surprise: "سربرايز!",
  wish: "كل سنة وإنتي طيبة يا سارة",

  cakeLine: "اتمني أمنية الأول.. وبعدين انفخي الشمع",
  wishDone: "أمنيتك في السكة ✨",

  // one balloon per wish: tap to pop and read
  balloons: [
    { from: "ماما", text: "ربنا يخليكي ليا وتفضلي ضحكة البيت 🤍" },
    { from: "مريم", text: "سنة كلها سفر وضحك وقعدات للفجر!" },
    { from: "أحمد", text: "كل سنة وإنتي أجمل وأقرب لأحلامك" },
    { from: "تيتا", text: "يا رب يفرّح قلبك زي ما بتفرّحينا" },
    { from: "الشلة", text: "متنسيش إنك عازمانا 😂🎉" }
  ],

  gift: {
    title: "هديتك!",
    text: "عشا في مكانك المفضل يوم الجمعة 🍽️ والحجز باسمك"
  },
  from: "بحبك، أحمد"
};
