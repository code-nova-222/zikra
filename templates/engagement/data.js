// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Engagement: a ring box opens -> polaroids of how it happened -> "him or her?" -> the party invitation.
// Photos: put them in this folder and write photo:"photo1.jpg". Leave photo empty to show the emoji.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  look: "rose",                  // rose | lilac | coral | burgundy | emerald | navy  (colours and fonts; ?look= previews another)
  lang: "ar", dir: "rtl",
  title: "خطوبة منى وكريم 💍",
  sounds: true,                    // soft effects: box click, sparkles, swipes (no music). false = silent
  audio: "",                       // optional: "track.mp3" in this folder, loops softly after the box opens

  her: { name: "منى", photo: "", emoji: "👩🏻" },
  him: { name: "كريم", photo: "", emoji: "👨🏻" },
  saidYes: "قالت أيوه!",
  line: "وقرّرنا نكمّل الحكاية سوا 💍",

  // swipe the top polaroid away to see the next
  polaroids: [
    { photo: "", emoji: "☕", caption: "أول قهوة.. اتأخر نص ساعة" },
    { photo: "", emoji: "🌊", caption: "إسكندرية، وأول صورة سوا" },
    { photo: "", emoji: "💍", caption: "طلبها قدّام البحر، وهي عيطت قبل ما يكمّل" }
  ],

  // "him or her?": answer is "her", "him" or "both". There is no wrong answer, only a reaction.
  game: [
    { q: "مين اللي بيتأخر دايماً؟", answer: "him", say: "كريم طبعاً، من أول قهوة 😂" },
    { q: "مين اللي قال \"بحبك\" الأول؟", answer: "her", say: "منى، وكريم اتكسف يرد 🙈" },
    { q: "مين اللي بيختار الأكل؟", answer: "both", say: "ولا حد.. بيفضلوا يقولوا \"اللي تحبه\" ساعة 😅" }
  ],

  party: {
    title: "مستنيينكم في الخطوبة",
    date: "2027-06-03T20:00:00",
    dateText: "الخميس ٣ يونيو ٢٠٢٧ · ٨ مساءً",
    venue: "نادي الجزيرة، الزمالك",
    map: "https://maps.google.com/?q=Gezira+Club"
  },

  rsvp: {
    whatsapp: "201000000000",      // country code without +. Leave "" to hide the RSVP.
    max: 6,
    message: "تأكيد حضور خطوبة منى وكريم 💍\nالاسم: {name}\nعدد الأفراد: {n}"
  },
  thanks: "هتنوّرونا! 🤍"
};
