// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Graduation: "Boarding pass". A boarding pass from school to the future (tear the stub) -> the route, one stop for each
// step of the journey -> a passport, one stamp for each achievement -> arrived: wishes like postcards, toss the cap, the party.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "مبروك التخرج يا يوسف 🎓",
  sounds: true,                    // effects: paper, plane, stamps (no music). false = silent

  name: "يوسف أحمد",
  flight: "ENG-2027",
  gate: "كلية الهندسة",
  seat: "الأول على الدفعة 😎",
  dateText: "٢٠ يوليو ٢٠٢٧",
  from: { code: "CAI", city: "أول يوم جامعة" },
  to: { code: "FUT", city: "المستقبل" },

  stops: [
    { year: "٢٠٢٢", title: "إعدادي هندسة", text: "أول محاضرة، وأول مرة يتوه في الكلية" },
    { year: "٢٠٢٣", title: "قسم الكهربا", text: "اختار القسم اللي محدش كان مصدق إنه هيختاره" },
    { year: "٢٠٢٥", title: "أول تدريب", text: "صيف كامل في شركة، ورجع بخبرة وصحاب" },
    { year: "٢٠٢٧", title: "مشروع التخرج", text: "سهر وقهوة ونجاح.. وامتياز!" }
  ],

  stamps: [                        // 4 or 6 work best
    { emoji: "🏆", label: "امتياز مع مرتبة الشرف" },
    { emoji: "💡", label: "أحسن مشروع تخرج" },
    { emoji: "🤝", label: "أول عرض شغل" },
    { emoji: "❤️", label: "فخر العيلة" }
  ],

  arrive: "وصلت يا بشمهندس!",
  arriveText: "الرحلة دي كانت حلوة بيك، واللي جاي أحلى",
  wishes: [
    { from: "بابا وماما", text: "تعبك ما راحش هدر. إحنا فخورين بيك أوي" },
    { from: "أختك", text: "أخيرًا هتفضالي وتوصلني 😂" }
  ],

  party: {                         // optional: delete it to hide
    title: "حفلة التخرج",
    date: "2027-07-20T18:00:00",
    dateText: "الثلاثاء ٢٠ يوليو · ٦ مساءً",
    venue: "حديقة الأزهر",
    map: "https://maps.google.com/?q=Al+Azhar+Park"
  },
  rsvp: { whatsapp: "201000000000", max: 4, message: "جاي حفلة تخرج يوسف 🎓\nالاسم: {name}\nالعدد: {n}" },
  reply: { whatsapp: "", message: "" }
};
