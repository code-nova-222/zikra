// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Exam results: "The match". Score a penalty (touch the ball) -> the stadium board rolls up to the real result ->
// the line-up: every subject is a player, the best one is the man of the match -> lift the cup 3 times, then the messages.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "نتيجة آدم ⚽",
  sounds: true,                    // stadium effects: the kick, the net, a crowd roar (no music, no voice). false = silent

  name: "آدم محمود",
  percent: 97.5,
  grade: "علمي رياضة · الأول على المدرسة 🔥",

  subjects: [
    { name: "رياضيات", score: 60, max: 60 },
    { name: "فيزياء", score: 58, max: 60 },
    { name: "كيمياء", score: 57, max: 60 },
    { name: "إنجليزي", score: 48, max: 50 },
    { name: "عربي", score: 76, max: 80 },
    { name: "تانية لغة", score: 39, max: 40 }
  ],

  cupTitle: "الكاس ده بتاعك",
  cupLine: "ودي لسه أول بطولة 🏆",
  wishes: [
    { from: "ماما", text: "سهرك ودعايا ما راحوش على الأرض. مبروك يا حبيبي" },
    { from: "بابا", text: "رفعت راسنا يا بطل" }
  ],
  reply: { whatsapp: "201000000000", message: "شكرًا يا جماعة ⚽🏆" }   // leave whatsapp "" to hide
};
