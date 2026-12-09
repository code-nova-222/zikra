// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Any occasion: "The scrapbook". A wrapped notebook (undo the ribbon) -> pages with photos taped in, and under every page
// a silver sticker to scratch for a hidden word -> decorate the last page with stickers, then the last line.
// Photos: put them in this folder and write photo:"photo1.jpg". Leave photo empty to show the emoji.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "دفترنا 📒",
  sounds: true,                    // effects: paper, scratching, pops (no music). false = silent

  to: "سارة",
  pagesTitle: "حاجات حلوة عنك",
  pages: [
    { photo: "", emoji: "🌻", caption: "أول رحلة", text: "اليوم اللي ضحكنا فيه لحد ما عيطنا", secret: "مجنونة" },
    { photo: "", emoji: "🎂", caption: "عيد ميلادك", text: "التورتة اللي وقعت ومحدش زعل", secret: "جدعة" },
    { photo: "", emoji: "📚", caption: "أيام المذاكرة", text: "إنتي اللي كنتي بتشدّيني دايمًا", secret: "سندي" }
  ],
  lastLine: "شكرًا إنك في حياتي، وكل صفحة فيها أحلى بيكي",
  from: "— منى",
  stickers: ["💖", "⭐", "🌸", "🎈", "🦋"],
  reply: { whatsapp: "201000000000", message: "الدفتر تحفة 🥹" }   // leave whatsapp "" to hide
};
