// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Sorry: rain on glass -> a crumpled note she unfolds -> the letter, line by line -> (optional) photos behind a fogged window -> one question -> the sky clears.
// The texts speak to a woman by default. For a man, change the words in "ui" below (e.g. "افتحها").
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  look: "rain",                  // rain | dawn | sepia  (colours and fonts; ?look= previews another)
  lang: "ar", dir: "rtl",
  title: "ليلى 🤍",
  sounds: true,                    // soft rain and paper sounds (no music). false = silent

  to: "ليلى",
  opening: "في كلام كان لازم يتقال من بدري",

  // the letter appears one line per tap, so she reads at her own pace
  letter: [
    "يا ليلى،",
    "أنا غلطت، ومش هقدّم أعذار.",
    "زعّلتك في وقت كنتي محتاجاني فيه، وده أكتر حاجة وجعاني.",
    "مش عايز أقول \"مكنش قصدي\"، لأن اللي يهم إنك اتأذيتي.",
    "اتعلمت إن السكوت مش حل، وإن سماعك أهم من إني أكون صح.",
    "أنا آسف، من قلبي."
  ],
  sign: "أحمد",

  // optional: her photos behind a fogged-up window; she wipes the fog to see each one. Delete "photos" to skip.
  photosTitle: "وفي حاجات مقدرتش أقولها",
  photos: [
    // { src: "photos/photo1.jpg", caption: "ضحكتك دي أحلى حاجة في يومي" }
  ],

  question: "نبدأ صفحة جديدة؟",
  yes: "يلا نبدأ",
  notYet: "مش دلوقتي",

  // after "yes" the rain stops and the sky clears
  gestureTitle: "وعشان البداية تبقى حلوة",
  gesture: "عشا يوم الجمعة، في المكان اللي تختاريه. وأنا اللي هسمع المرة دي 🌷",

  // after "not yet": no pressure
  notYetMsg: "حقّك. هستناكي، من غير ضغط ومن غير ما أستعجلك 🤍",

  // her answer reaches you on WhatsApp (country code without +). Leave "" to hide the button.
  whatsapp: "201000000000",
  replyYes: "قريت جوابك 🤍 يلا نبدأ صفحة جديدة",
  replyNotYet: "قريت جوابك. محتاجة شوية وقت 🤍",

  ui: {}                           // optional: override any interface text, e.g. { tapPaper: "افتحها" }
};
