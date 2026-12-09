// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Birthday: "Arcade". An arcade cabinet (drop the coin in) -> a quick game: catch the gifts, dodge the broccoli ->
// a level for each year worth remembering -> a high-score board of wishes, then blow out the pixel candles.
// Photos are not needed here: every level has an emoji. English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "عيد ميلاد سارة 🎮",
  sounds: true,                    // game effects: coins, bumps, puffs (no music). false = silent

  name: "سارة",
  age: 25,
  goal: 10,                        // how many gifts to catch to pass the level (after 30 seconds it opens anyway)

  levels: [                        // one per year worth remembering
    { age: 6, emoji: "🚲", text: "أول عجلة، وأول ركبة مجروحة" },
    { age: 15, emoji: "🎸", text: "السنة اللي قررت تبقى روك ستار (لمدة أسبوعين)" },
    { age: 22, emoji: "🎓", text: "اتخرجت ورقصت على المسرح" },
    { age: 25, emoji: "👑", text: "النهارده: أحلى ليفل لسه جاي" }
  ],

  wishes: [                        // the high-score board
    { from: "ماما", text: "كل سنة وانتي نور البيت" },
    { from: "مريم", text: "أحسن بارتنر في الدنيا 🎮" },
    { from: "عمر", text: "لسه مديونالي بيتزا" }
  ],
  candles: 5,                      // pixel candles to blow out (up to 9)

  reply: { whatsapp: "201000000000", message: "شكرًا يا جماعة! 🎮💖" }   // leave whatsapp "" to hide
};
