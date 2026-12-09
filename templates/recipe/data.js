// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Mother's Day: "Mum's recipe". A recipe card for "the best mum" -> drag every ingredient into the pot and stir 3 times
// -> lift the cover off the dish for the message, and the things she taught you.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "وصفة ماما ❤",
  sounds: true,                    // effects: bubbling, stirring, a lid (no music). false = silent

  recipeTitle: "طريقة عمل أحلى أم",
  ingredients: [
    { amount: "كوباية كبيرة", name: "حنان", emoji: "🤍" },
    { amount: "ملعقتين", name: "صبر", emoji: "🍯" },
    { amount: "رشة", name: "خوف علينا", emoji: "🧂" },
    { amount: "حزمة", name: "دعوات", emoji: "🌿" },
    { amount: "على الآخر", name: "ضحك", emoji: "🍋" }
  ],
  dishEmoji: "🍲",
  message: "كل سنة وإنتي طيبة يا ست الكل",
  from: "— ولادك اللي بيحبوكي",
  taught: [
    "إن البيت مش حيطان، البيت إنتي",
    "إن اللقمة الحلوة تتقسم",
    "إن الدعوة تسبق أي خطوة"
  ],
  reply: { whatsapp: "201000000000", message: "حبايبي ❤️ ربنا يخليكم ليا" }   // leave whatsapp "" to hide
};
