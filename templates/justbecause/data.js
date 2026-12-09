// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Just because: a sticky note to peel -> a jar of reasons -> a photo wall -> a coupon to tear off.
// Photos: put them in this folder and write photo:"photo1.jpg". Leave photo empty to show the emoji.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  look: "pastel",                // pastel | sunset | ocean  (colours and fonts; ?look= previews another)
  lang: "ar", dir: "rtl",
  title: "من غير مناسبة 💛",
  sounds: true,                    // soft effects: peel, pop, paper, tear (no music). false = silent
  audio: "",                       // optional: "track.mp3" in this folder

  to: "نور",
  from: "يوسف",
  note: "افتحيني 💛",
  hello: "مفيش مناسبة.. بس كان لازم أقولك كام حاجة",

  // the jar: one reason per tap, in random order
  reasons: [
    "ضحكتك لما بتحاولي ما تضحكيش",
    "إنك بتفتكري أصغر تفاصيلي",
    "صوتك الصبح وإنتي لسه صاحية",
    "إنك بتعملي شاي ليا من غير ما أطلب",
    "صبرك عليّا وأنا قافش",
    "إنك بتحوّلي أي يوم عادي لذكرى",
    "رسايلك الطويلة اللي بتبدأ بـ \"بص بقى\"",
    "إنك بتصدّقي فيا أكتر ما أنا مصدّق في نفسي",
    "رقصتك العبيطة في المطبخ",
    "إنك بيتي"
  ],

  photos: [
    { photo: "", emoji: "🎡", caption: "يوم الملاهي" },
    { photo: "", emoji: "🍦", caption: "آيس كريم في الشتا" },
    { photo: "", emoji: "🌅", caption: "غروب دهب" },
    { photo: "", emoji: "🐱", caption: "القطة اللي اتبنتنا" }
  ],

  coupon: {
    title: "كوبون حضن مجاني",
    text: "صالح في أي وقت، من غير تاريخ انتهاء، ويتجدّد تلقائياً 🤗",
    stamp: "مقبول"
  }
};
