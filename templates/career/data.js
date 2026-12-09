// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Career wedding: the job is the identity of the whole invitation (programmer, engineer or officer), then one scrolling invitation:
// the card -> the couple -> their road to the wedding day -> verse & duaa -> the day & venue -> RSVP -> live photo album.
// English: set lang:"en", dir:"ltr" and write the texts in English.
//
// Personal links for each guest (optional, add them to the link you send):
//   ?to=عائلة الأستاذ أحمد     -> written on the envelope and filled in the RSVP name
//   ?n=4                       -> the most guests this invitation allows
//   e.g.  https://.../sara-omar/?to=عائلة%20الأستاذ%20أحمد&n=4
window.EVENT = {
  lang: "ar", dir: "rtl",
  job: "programmer",               // programmer | engineer | officer | doctor  (changes the look, the opening, the words and the sounds)
  title: "دعوة زفاف سارة وعمر",
  sounds: true,                    // soft effects only (keys, pencil, stamp, paper, camera, rice). No music at all. false = silent
  ambience: "room",                // quiet background while the invitation is open: "room" (built in: fan / office / wind / clinic, by job),
                                   // "water.mp3" (a recorded ambience in this folder, no music), or "" for none

  bride: "سارة",
  groom: "عمر",
  initials: "س ع",                 // shown on the wax seal and at the end
  bismillah: "بسم الله الرحمن الرحيم",
  hosts: "تتشرّف أسرة الأستاذ محمود علي وأسرة الأستاذ خالد حسن",   // leave "" to hide
  invite: "بدعوتكم لحضور حفل زفاف نجليهما",

  // ---- the couple (photo: a file in this folder, e.g. "groom.jpg"; leave "" to show a monogram) ----
  couple: {
    groom: { photo: "", line: "نجل الأستاذ خالد حسن", about: "بيحب القهوة الصبح والطرق الطويلة" },
    bride: { photo: "", line: "كريمة الأستاذ محمود علي", about: "طبيبة أسنان، بتحب الكتب والزرع والبحر" }
  },

  // ---- their road to the wedding day (oldest first). The wedding day is added at the end automatically ----
  // icon: home | fatiha | ring | cake | pen | henna | heart | moon | plane | coffee | star     photo: optional file in this folder
  // place / time / map: optional, for a stop guests are invited to as well (e.g. the henna night)
  story: [
    { date: "2024-11-08", icon: "home",   title: "أول زيارة",     text: "أول زيارة للبيت، وكوباية شاي ما اتشربتش من التوتر" },
    { date: "2024-12-20", icon: "fatiha", title: "قراية الفاتحة", text: "قرينا الفاتحة وسط الأهل، وبقى الكلام رسمي" },
    { date: "2025-03-14", icon: "ring",   title: "الخطوبة",       text: "دبلتين ووعد، وفرحة الأهل كانت أحلى حاجة" },
    { date: "2025-08-02", icon: "cake",   title: "عيد ميلاد سارة", text: "أول عيد ميلاد ليها واحنا مخطوبين، وأول تورتة نختارها سوا" },
    { date: "2026-10-23", icon: "pen",    title: "كتب الكتاب",    text: "قال: قبلت. وبقينا على سنة الله ورسوله" },
    { date: "2027-04-14", icon: "henna",  title: "ليلة الحنة",    text: "ليلة البنات والحنة، والكل معزوم",
      place: "بيت العروسة، المعادي", time: "بعد العشاء", map: "https://maps.google.com/?q=Maadi+Cairo" }
  ],

  date: "2027-04-16T19:00:00",     // used for the countdown, the calendar and the last stop of the road
  dateText: "الجمعة ١٦ أبريل ٢٠٢٧",
  timeText: "بعد صلاة المغرب",
  durationHours: 5,                // for "add to calendar"; after it ends the page thanks the guests

  venue: {
    name: "قاعة الياسمين",
    address: "فندق النيل، الزمالك، القاهرة",
    map: "https://maps.google.com/?q=Zamalek+Cairo",   // the button link
    mapQuery: "Zamalek, Cairo",                          // what the small map shows; "" hides the map
    notes: ["قاعة منفصلة للسيدات", "يوجد مصلّى وأماكن انتظار للسيارات"]   // short lines, or []
  },
  dress: "رسمي، والألوان الهادية تنوّر 🤍",

  verse: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
  verseRef: "سورة الروم، الآية ٢١",

  duaas: [
    "بارك الله لكما وبارك عليكما وجمع بينكما في خير",
    "ربنا يتمّم بخير ويجعله بيت مليان مودة ورحمة",
    "اللهم ألّف بين قلبيهما وارزقهما الذرية الصالحة"
  ],

  rsvp: {
    whatsapp: "201000000000",      // the couple's number, country code without +
    max: 6,                        // max guests per invitation (a link's ?n= overrides it)
    yesMessage: "تأكيد حضور زفاف سارة وعمر 🤍\nالاسم: {name}\nعدد الأفراد: {n}\nدعوتي لكم: {duaa}",
    noMessage: "معتذر عن حضور زفاف سارة وعمر 🤍\nالاسم: {name}\nدعوتي لكم: {duaa}"
  },

  // ---- words from the guests: written after the duaa, saved in messages.json in the couple's Drive ----
  // script: the Apps Script URL from the README. The couple read everything from their own link: ...?couple=<the SECRET in the script>
  // Leave script "" and the words go with the guest's WhatsApp RSVP instead. Remove the block to hide the box.
  messages: { script: "" },

  // ---- live photo album from the groom's Google Drive ----
  // 1. In Drive, share the folder: "Anyone with the link" -> Viewer.
  // 2. folder: paste the folder link (or its id). apiKey: a Google API key with the Drive API enabled (see README).
  //    Or instead of folder+apiKey: script: the URL of the Apps Script in the README.
  // New photos appear on the page by themselves, while guests are looking.
  // No Drive? List files in this folder in photos: ["1.jpg", "2.jpg"]. Remove the whole gallery block to hide the album.
  gallery: {
    folder: "",
    apiKey: "",
    script: "",
    photos: [],
    upload: "",                    // optional link where guests can add their photos (e.g. a Google Form)
    refreshSeconds: 45
  },

  closing: "بارك الله لكما وبارك عليكما وجمع بينكما في خير"
};
