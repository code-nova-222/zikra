// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// CUSTOM: for anything not covered (surgery, promotion, trip, new home...).
// Moments: a pop-up card -> "open when" envelopes -> photos -> wishes and a closing surprise.
// Every moment after the card is optional: delete its field (or leave it empty) to skip it.
// English: set lang:"en", dir:"ltr" and write the texts in English.
// This sample is a "get well soon" message.
window.EVENT = {
  look: "sage",                  // sage | sunset | ocean | lilac  (colours and fonts; ?look= previews another)
  lang: "ar", dir: "rtl",
  title: "ألف سلامة يا بابا 🌿",
  sounds: true,                    // soft effects: paper, pop, chime (no music). false = silent
  audio: "",                       // optional: "track.mp3" in this folder
  accent: "",                      // optional: your own main color, e.g. "#D9534F"

  card: {
    cover: "لبابا 🤍",             // on the closed card
    pop: "🌿",                     // the thing that pops up when it opens (an emoji)
    title: "ألف سلامة يا بابا",
    text: "العملية عدّت على خير، والبيت كله مستنيك ترجع أحسن من الأول."
  },

  notesTitle: "افتحها لما...",
  notes: [
    { label: "تحس بملل", text: "كلّمنا في أي وقت، إحنا هنا نسمعك ونضحّكك." },
    { label: "تتوجع", text: "الألم ده مؤقت، وبكرة تبقى أحسن. صبّرك ربنا." },
    { label: "تفتقد الدنيا", text: "الدنيا مستنياك، وإنت أحلى حاجة فيها." }
  ],

  photosTitle: "أيامنا الحلوة",
  photos: [                        // photo: "photo1.jpg" in this folder, or leave "" to show the emoji
    { photo: "", emoji: "🏖️", caption: "سفرية الصيف" },
    { photo: "", emoji: "🍖", caption: "شوي يوم الجمعة" },
    { photo: "", emoji: "⚽", caption: "ماتش العيلة" }
  ],

  wishesTitle: "دعوات الأحباب",
  wishes: [
    { from: "ماما", text: "ربنا يشفيك ويقومك بالسلامة" },
    { from: "أحمد", text: "إنت أقوى واحد عرفته" }
  ],
  surprise: { title: "في انتظارك 🌴", text: "أول ما تقوم بالسلامة، هنسافر كلنا يومين نغيّر جو" },
  reply: { whatsapp: "", message: "وصلتني رسالتكم 🤍" },   // leave whatsapp "" to hide the reply button
  from: "ولادك"
};
