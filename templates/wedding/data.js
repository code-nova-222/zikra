// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Wedding invitation: sealed envelope -> invitation card -> verse & duaa -> the day & RSVP -> blessing.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "دعوة زفاف سارة وعمر",
  sounds: true,                    // soft effects: seal crack, paper, chimes (no music). false = silent
  audio: "",                       // optional: "track.mp3" in this folder (e.g. a nasheed), loops softly after the seal opens

  bride: "سارة",
  groom: "عمر",
  initials: "س ع",                 // shown on the wax seal and the last screen
  bismillah: "بسم الله الرحمن الرحيم",
  hosts: "تتشرّف أسرة الأستاذ محمود علي وأسرة الأستاذ خالد حسن",   // leave "" to hide
  invite: "بدعوتكم لحضور حفل زفاف نجليهما",

  date: "2027-04-16T19:00:00",     // used for the countdown and the calendar
  dateText: "الجمعة ١٦ أبريل ٢٠٢٧",
  timeText: "بعد صلاة المغرب",
  durationHours: 5,                // for "add to calendar"

  venue: {
    name: "قاعة الياسمين",
    address: "فندق النيل، الزمالك، القاهرة",
    map: "https://maps.google.com/?q=Zamalek+Cairo"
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
    max: 6,                        // max guests per invitation
    yesMessage: "تأكيد حضور زفاف سارة وعمر 🤍\nالاسم: {name}\nعدد الأفراد: {n}\nدعوتي لكم: {duaa}",
    noMessage: "معتذر عن حضور زفاف سارة وعمر 🤍\nالاسم: {name}\nدعوتي لكم: {duaa}"
  },

  closing: "بارك الله لكما وبارك عليكما وجمع بينكما في خير"
};
