// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Anniversary: "Our film". A cinema ticket (tear it) -> the curtains open, every scene is one memory -> intermission:
// popcorn that carries little notes -> the credits roll, then how many days you have had together.
// Photos: put them in this folder and write photo:"photo1.jpg". Leave photo empty to show the emoji.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "فيلمنا 🎬",
  sounds: true,                    // effects: the ticket, the projector, popcorn (no music). false = silent

  film: "فيلمنا",
  couple: "ليلى و يوسف",
  seat: "٧ · مقعدين جنب بعض",
  since: "2022-04-14",             // the day it started: the last screen counts the days from here

  scenes: [
    { year: "٢٠٢٢", photo: "", emoji: "☕", title: "المشهد الأول", text: "قهوة اتدلقت، واعتذار طوّل ساعتين" },
    { year: "٢٠٢٣", photo: "", emoji: "🌧️", title: "تحت المطر", text: "أول خناقة وأول صلح، تحت مظلة واحدة" },
    { year: "٢٠٢٤", photo: "", emoji: "💍", title: "السؤال", text: "سؤال واحد وإجابة واحدة: أيوه" },
    { year: "٢٠٢٥", photo: "", emoji: "🏡", title: "بيتنا", text: "أول مفتاح، وأول عشا محروق سوا" }
  ],

  notes: [                         // one per popcorn tap
    "لسه بحب ضحكتك زي أول يوم",
    "إنت أحلى قرار خدته",
    "شكرًا إنك بتستحملني الصبح 😅",
    "سنة كمان؟ لأ.. العمر كله"
  ],

  credits: [
    { role: "إخراج", name: "ربنا اللي جمعنا" },
    { role: "تصوير", name: "كل الصور اللي على موبايلك" },
    { role: "موسيقى تصويرية", name: "ضحكتك" },
    { role: "شكر خاص", name: "للقهوة اللي اتدلقت" }
  ],
  ending: "النهاية؟ لأ.. دي لسه البداية ❤",

  reply: { whatsapp: "201000000000", message: "شفت الفيلم ❤️ وعايزة جزء تاني" }   // leave whatsapp "" to hide
};
