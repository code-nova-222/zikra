/* Wedding invitation. Do not edit per customer: edit data.js instead.
   Flow: sealed envelope -> one scrolling invitation (card, couple, road, verse & duaa, the day, RSVP, live album, blessing). */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var Q = new URLSearchParams(location.search);
  var GUEST = (Q.get("to") || "").trim().slice(0, 60);
  var UI = {
    ar: { tapSeal: "اضغط على الختم لفتح الدعوة", wedding: "دعوة زفاف", to: "إلى", forYou: "دعوة خاصة لـ", scroll: "مرّر لأسفل",
      nav: { invite: "الدعوة", story: "حكايتنا", day: "الموعد", rsvp: "الحضور", gallery: "الصور" },
      coupleKicker: "العروسين", groomLabel: "العريس", brideLabel: "العروسة",
      storyKicker: "حكايتنا", storyTitle: "الطريق لحد يوم الفرح", finalTitle: "يوم الفرح", finalText: "وهنا بنستناكم 🤍", days: "بعدها بأيام",
      verseKicker: "وأجمل ما يُقال", duaaTitle: "ادعُ للعروسين", amen: "اللهم آمين 🤍",
      theDay: "موعدنا", d: "يوم", h: "ساعة", m: "دقيقة", s: "ثانية", today: "النهارده اليوم الموعود 🤍", done: "تمّ الزفاف بحمد الله 🤍",
      at: "في", map: "افتح الخريطة", calendar: "أضف للتقويم", dress: "الزي:",
      rsvpTitle: "هتشرّفونا؟", rsvpSub: "ردّكم ودعوتكم هيوصلونا على واتساب بضغطة", name: "اسمك", guests: "عدد الأفراد",
      yes: "هحضر بإذن الله", no: "معتذر مش هقدر", ticket: "بطاقة حضور", persons: "أفراد", person: "فرد", waiting: "في انتظاركم",
      sorry: "هنفتقدكم، ودعواتكم وصلت 🤍", change: "تعديل الرد", thanks: "شكرًا لكل اللي شرّفونا ودعوا لنا 🤍",
      wordTitle: "اكتب كلمة للعروسين", wordSub: "هتتحفظ وتوصلهم بعد الفرح", wordPh: "كلمة من القلب…", wordName: "اسمك",
      wordSend: "ابعت كلمتك", wordDone: "وصلت كلمتك، وهتوصلهم بعد الفرح بإذن الله 🤍", wordLocal: "كلمتك هتتبعت مع تأكيد حضورك 🤍",
      wordsKicker: "كلام المعازيم", wordsTitle: "كلمات اتكتبت لكم", wordsNone: "لسه مفيش كلمات",
      qrHint: "صوّر البطاقة واعرض الكود على باب القاعة", place: "المكان:",
      galleryKicker: "ألبوم الفرح", galleryTitle: "صور الفرح", live: "بيتحدّث لوحده أول ما تترفع صور جديدة",
      empty: "الصور هتظهر هنا أول ما تترفع على الألبوم، تابعونا يوم الفرح", upload: "شارك صورك", newPhotos: "وصلت صور جديدة 🤍",
      seeYou: "نشوفكم على خير", again: "افتح الدعوة من الأول", close: "إغلاق", prev: "السابقة", next: "التالية",
      soundOn: "تشغيل الأصوات", soundOff: "كتم الأصوات" },
    en: { tapSeal: "Tap the seal to open your invitation", wedding: "Wedding invitation", to: "To", forYou: "A personal invitation for", scroll: "Scroll down",
      nav: { invite: "Invite", story: "Our story", day: "The day", rsvp: "RSVP", gallery: "Photos" },
      coupleKicker: "The couple", groomLabel: "The groom", brideLabel: "The bride",
      storyKicker: "Our story", storyTitle: "The road to our wedding day", finalTitle: "The wedding day", finalText: "And here we wait for you 🤍", days: "Days later",
      verseKicker: "In His words", duaaTitle: "A prayer for the couple", amen: "Ameen 🤍",
      theDay: "The day", d: "Days", h: "Hours", m: "Min", s: "Sec", today: "Today is the day 🤍", done: "Alhamdulillah, we are married 🤍",
      at: "at", map: "Open in Maps", calendar: "Add to calendar", dress: "Attire:",
      rsvpTitle: "Will you join us?", rsvpSub: "Your reply and your prayer reach us on WhatsApp", name: "Your name", guests: "Guests",
      yes: "Joyfully accept", no: "Regretfully decline", ticket: "Guest card", persons: "guests", person: "guest", waiting: "We await you",
      sorry: "We'll miss you. Your prayer reached us 🤍", change: "Change my reply", thanks: "Thank you to everyone who joined us and prayed for us 🤍",
      wordTitle: "Write a few words to the couple", wordSub: "Kept safe and shown to them after the wedding", wordPh: "From the heart…", wordName: "Your name",
      wordSend: "Send", wordDone: "Your words are saved for the couple 🤍", wordLocal: "Your words will go with your RSVP 🤍",
      wordsKicker: "From the guests", wordsTitle: "Words written for you", wordsNone: "No words yet",
      qrHint: "Keep this card and show the code at the door", place: "Where:",
      galleryKicker: "The album", galleryTitle: "Wedding photos", live: "Updates by itself as new photos are added",
      empty: "Photos appear here as soon as they are added to the album. Check back on the day", upload: "Share your photos", newPhotos: "New photos just arrived 🤍",
      seeYou: "See you there", again: "Open the invitation again", close: "Close", prev: "Previous", next: "Next",
      soundOn: "Sound on", soundOff: "Mute" }
  };
  /* ---- the groom's (or bride's) job is the identity of the whole invitation: programmer | engineer | officer | doctor ---- */
  var JOB = Q.get("job") || D.job;   // ?job= lets you preview the other identities
  if (!{ programmer: 1, engineer: 1, officer: 1, doctor: 1 }[JOB]) JOB = "programmer";
  var JT = {
    programmer: {
      ar: { wedding: "invitation.exe", heroTag: "// دعوة فرح", tapSeal: "اضغط ▶ Run لفتح الدعوة", run: "▶ Run",
        storyKicker: "git log", storyTitle: "سجل الكوميتات لحد يوم الفرح", finalTitle: "release v1.0: يوم الفرح", finalText: "deploy على الهوا، ومستنيينكم 🚀",
        theDay: "Deadline", rsvpTitle: "هتعمل join؟", rsvpSub: "ردك بيوصلنا على واتساب كـ request", yes: "accept ✓ هحضر", no: "decline، مش هقدر",
        ticket: "Access Token", waiting: "200 OK", seeYou: "نشوفكم في القاعة، مش في الـ meeting 😄", qrHint: "اعرض الـ token ده على باب القاعة",
        nav: { invite: "main", story: "git log", day: "deadline", rsvp: "join", gallery: "assets" }, coupleKicker: "الـ contributors" },
      en: { wedding: "invitation.exe", heroTag: "// wedding invitation", tapSeal: "Press ▶ Run to open", run: "▶ Run",
        storyKicker: "git log", storyTitle: "Commits up to the wedding day", finalTitle: "release v1.0: the wedding", finalText: "Going live, we wait for you 🚀",
        theDay: "Deadline", rsvpTitle: "Will you join?", yes: "accept ✓", no: "decline", ticket: "Access token", waiting: "200 OK",
        nav: { invite: "main", story: "git log", day: "deadline", rsvp: "join", gallery: "assets" }, coupleKicker: "Contributors" } },
    engineer: {
      ar: { wedding: "لوحة رقم ٠١ · دعوة فرح", heroTag: "مشروع زفاف · لوحة رقم ٠١", tapSeal: "اضغط اعتماد اللوحة", run: "اعتماد اللوحة ✓",
        storyKicker: "مراحل المشروع", storyTitle: "من الأساسات لحد التسليم", finalTitle: "تسليم المشروع: يوم الفرح", finalText: "الافتتاح الرسمي، ومستنيينكم 📐",
        theDay: "موعد التسليم", rsvpTitle: "هتحضر الافتتاح؟", ticket: "تصريح دخول الموقع", waiting: "معتمد", seeYou: "نشوفكم في الافتتاح",
        qrHint: "اعرض التصريح ده على باب القاعة", nav: { invite: "اللوحة", story: "المراحل", day: "التسليم", rsvp: "الحضور", gallery: "الصور" }, coupleKicker: "فريق المشروع" },
      en: { wedding: "Sheet 01 · Wedding", heroTag: "Wedding project · sheet 01", tapSeal: "Tap approve", run: "Approve ✓",
        storyKicker: "Project phases", storyTitle: "From foundations to handover", finalTitle: "Handover: the wedding day", finalText: "Grand opening, we wait for you 📐",
        theDay: "Handover", ticket: "Site pass", waiting: "Approved", coupleKicker: "Project team" } },
    officer: {
      ar: { wedding: "سري للغاية", heroTag: "أمر استدعاء رقم ١٤٤٨", tapSeal: "اضغط لفتح الملف", run: "افتح الملف",
        storyKicker: "سجل الخدمة", storyTitle: "المهمة لحد يوم الفرح", finalTitle: "ساعة الصفر: يوم الفرح", finalText: "التمام عند القاعة 🫡",
        theDay: "ساعة الصفر", rsvpTitle: "تمام يا فندم؟", rsvpSub: "الرد بيوصل للقيادة على واتساب 😄", yes: "تمام يا فندم، حاضر", no: "معتذر يا فندم",
        ticket: "تصريح مرور", waiting: "تمام", seeYou: "في انتظار حضوركم. انتهى", qrHint: "اعرض التصريح على البوابة",
        nav: { invite: "الأمر", story: "الخدمة", day: "ساعة الصفر", rsvp: "التمام", gallery: "الصور" }, coupleKicker: "أطراف المهمة" },
      en: { wedding: "Top secret", heroTag: "Order no. 1448", tapSeal: "Tap to open the file", run: "Open the file",
        storyKicker: "Service record", storyTitle: "The mission up to the wedding day", finalTitle: "Zero hour: the wedding", finalText: "Report at the hall 🫡",
        theDay: "Zero hour", rsvpTitle: "Reporting for duty?", yes: "Yes sir, I'll be there", no: "Regrets, sir", ticket: "Pass", waiting: "Cleared" } },
    doctor: {
      ar: { wedding: "روشتة فرح", heroTag: "روشتة رقم ١٦ · عيادة الفرح", tapSeal: "اضغط علشان الدكتور يمضي الروشتة", run: "امضي الروشتة ✍️",
        storyKicker: "الملف الطبي", storyTitle: "الحالة من أول كشف لحد الفرح", finalTitle: "الجرعة الأخيرة: يوم الفرح", finalText: "العلاج حضوركم، ومستنيينكم 🩺",
        theDay: "ميعاد الكشف", rsvpTitle: "هتيجي في الميعاد؟", rsvpSub: "ردّك بيوصل للعيادة على واتساب 😄", yes: "حاضر يا دكتور", no: "معتذر يا دكتور",
        ticket: "كارت متابعة", waiting: "حالة مستقرة", seeYou: "نشوفكم في القاعة، من غير طابور 😄", qrHint: "اعرض الكارت على الاستقبال",
        nav: { invite: "الروشتة", story: "الملف", day: "الميعاد", rsvp: "الحضور", gallery: "الأشعة" }, coupleKicker: "طرفين الروشتة" },
      en: { wedding: "Wedding prescription", heroTag: "Prescription no. 16 · The wedding clinic", tapSeal: "Tap so the doctor signs", run: "Sign it ✍️",
        storyKicker: "Medical file", storyTitle: "From the first visit to the wedding", finalTitle: "Final dose: the wedding day", finalText: "The cure is you being there 🩺",
        theDay: "Appointment", rsvpTitle: "Keeping the appointment?", yes: "Yes, doctor", no: "Sorry, doctor", ticket: "Follow-up card", waiting: "Stable",
        nav: { invite: "Rx", story: "File", day: "Appointment", rsvp: "RSVP", gallery: "Scans" }, coupleKicker: "On the prescription" } }
  };
  var T = Object.assign({}, UI[L], JT[JOB][L] || {}, D.ui || {});
  var root = document.documentElement;
  root.setAttribute("data-job", JOB);
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || (D.bride + " & " + D.groom);
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, txt, fn) { var b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function svg(html, cls) { var s = el("span", cls); s.innerHTML = html; return s; }
  function link(cls, txt, href) { var a = el("a", cls, txt); a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; }
  function num(n) { return L === "ar" ? Number(n).toLocaleString("ar-EG", { useGrouping: false }) : String(n); }
  function pad(n) { return (n < 10 ? num(0) : "") + num(n); }
  function day(s) { var p = String(s).slice(0, 10).split("-"); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
  function fmtDate(d) { return d.toLocaleDateString(L === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  var STAR = '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="9" y="9" width="22" height="22"/><rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)"/><circle cx="20" cy="20" r="3.2" fill="currentColor" stroke="none"/></svg>';
  var ROSETTE = '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width=".8">' +
    [0, 15, 30, 45, 60, 75].map(function (a) { return '<rect x="22" y="22" width="56" height="56" transform="rotate(' + a + ' 50 50)"/>'; }).join("") +
    '<circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="49" stroke-width=".4"/></svg>';
  var LAMPS = {   // three things that light up when a duaa is chosen
    programmer: '<svg viewBox="0 0 44 70"><rect x="3" y="20" width="38" height="46" rx="5" fill="#161B22" stroke="#30363D" stroke-width="2"/><path d="M10 32h16M10 40h22M10 48h12" stroke="#30363D" stroke-width="3" stroke-linecap="round"/><circle class="glow" cx="33" cy="32" r="11" fill="#3FB950" opacity="0"/><circle class="light" cx="33" cy="32" r="3.5"/><line x1="22" y1="0" x2="22" y2="20" stroke="#30363D" stroke-width="2"/></svg>',
    engineer: '<svg viewBox="0 0 44 80"><line x1="22" y1="0" x2="22" y2="24" stroke="#CFE3FF" stroke-width="1.4"/><rect x="16" y="22" width="12" height="9" fill="none" stroke="#CFE3FF" stroke-width="1.4"/><circle class="glow" cx="22" cy="48" r="22" fill="#FFD166" opacity="0"/><path class="light" d="M22 31c-10 0-15 8-15 15 0 7 6 10 8 16h14c2-6 8-9 8-16 0-7-5-15-15-15z" stroke="#CFE3FF" stroke-width="1.4"/><path d="M17 62h10M18 66h8" stroke="#CFE3FF" stroke-width="1.4"/><path d="M19 52l3-5 3 5" fill="none" stroke="#CFE3FF" stroke-width="1"/></svg>',
    doctor: '<svg viewBox="0 0 54 64"><line x1="27" y1="0" x2="27" y2="14" stroke="#9FC9C6" stroke-width="1.6"/><rect x="4" y="14" width="46" height="38" rx="7" fill="#0F3B45" stroke="#9FC9C6" stroke-width="2"/><circle class="glow" cx="27" cy="33" r="22" fill="#4FE0C7" opacity="0"/><path class="light" d="M27 43s-11-6.5-11-13.5a5.6 5.6 0 0 1 11-1.8 5.6 5.6 0 0 1 11 1.8C38 36.5 27 43 27 43z" stroke="#9FC9C6" stroke-width="1.4"/><path d="M8 47h10l3-5 4 9 3-6h18" fill="none" stroke="#4FE0C7" stroke-width="1.4" stroke-linejoin="round" opacity=".7"/></svg>',
    officer: '<svg viewBox="0 0 50 60"><circle class="glow" cx="25" cy="30" r="24" fill="#F2D27A" opacity="0"/><path class="light" d="M25 8l5.6 12.4 13.4 1.4-10 9 2.8 13.2L25 37.4 13.2 44l2.8-13.2-10-9 13.4-1.4z" stroke="#7A5A1C" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  };
  var WALKERS = {
    programmer: '<svg viewBox="0 0 30 30"><rect x="2" y="2" width="26" height="26" rx="5" fill="#0D1117" stroke="#3FB950" stroke-width="2"/><path d="M8 11l4 4-4 4M14 20h8" stroke="#3FB950" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    engineer: '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="#0F3D6E" stroke="#fff" stroke-width="1.6"/><path d="M15 6v18M6 15h18" stroke="#fff" stroke-width="1.2"/><circle cx="15" cy="15" r="4" fill="none" stroke="#FFD166" stroke-width="2"/></svg>',
    doctor: '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="#fff" stroke="#12A3A0" stroke-width="2"/><path d="M15 22s-6.5-3.8-6.5-8a3.3 3.3 0 0 1 6.5-1 3.3 3.3 0 0 1 6.5 1c0 4.2-6.5 8-6.5 8z" fill="#E4577A"/></svg>',
    officer: '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="#3D4A2A" stroke="#C9A24A" stroke-width="2"/><path d="M15 6l2.6 5.8 6.2.6-4.7 4.2 1.4 6.2L15 19.6l-5.5 3.2 1.4-6.2-4.7-4.2 6.2-.6z" fill="#E8C56A"/></svg>'
  };
  var EMBLEMS = {
    programmer: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 22L8 50l22 28M70 22l22 28-22 28"/></svg>',
    engineer: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="40" stroke-dasharray="6 5"/>' +
      [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<rect x="45" y="4" width="10" height="10" transform="rotate(' + a + ' 50 50)"/>'; }).join("") + '</svg>',
    officer: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 70c-8-22 0-42 18-54M82 70c8-22 0-42-18-54"/>' +
      [0, 1, 2, 3, 4].map(function (k) { return '<ellipse cx="' + (20 - k * 1) + '" cy="' + (62 - k * 11) + '" rx="7" ry="3.5" transform="rotate(-50 ' + (20 - k) + ' ' + (62 - k * 11) + ')"/><ellipse cx="' + (80 + k) + '" cy="' + (62 - k * 11) + '" rx="7" ry="3.5" transform="rotate(50 ' + (80 + k) + ' ' + (62 - k * 11) + ')"/>'; }).join("") +
      '<path d="M50 74l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="currentColor"/></svg>',
    // a stethoscope whose tubes make a heart
    doctor: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M32 14v6M68 14v6"/>' +
      '<path d="M32 20c-12 0-16 12-12 24 5 15 30 30 30 30s25-15 30-30c4-12 0-24-12-24"/><path d="M50 74v6c0 8 8 10 14 10s12-4 12-12"/><circle cx="76" cy="72" r="6"/><circle cx="76" cy="72" r="2" fill="currentColor"/></svg>'
  };
  var LANTERN = '<svg viewBox="0 0 40 120"><defs><radialGradient id="halo"><stop offset="0" stop-color="#FFD98A" stop-opacity=".75"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient></defs>' +
    '<circle class="halo" cx="20" cy="86" r="38"/>' +
    '<line x1="20" y1="0" x2="20" y2="50" stroke="#B8914A" stroke-width="1"/><circle cx="20" cy="53" r="3" fill="none" stroke="#B8914A" stroke-width="1.2"/>' +
    '<path d="M11 64 L20 56 L29 64 Z" fill="#B8914A"/>' +
    '<path d="M10 65 H30 L34 84 L30 104 H10 L6 84 Z" fill="#1F3A32" stroke="#B8914A" stroke-width="1.2"/>' +
    '<path class="light" d="M12 68 H28 L31 84 L28 101 H12 L9 84 Z"/>' +
    '<path d="M20 65 V104 M6 84 H34 M13 65 L10 84 L13 104 M27 65 L30 84 L27 104" stroke="#B8914A" stroke-width=".7" fill="none"/>' +
    '<path d="M12 104 H28 L24 111 H16 Z" fill="#B8914A"/><line x1="20" y1="111" x2="20" y2="118" stroke="#B8914A" stroke-width="1.2"/></svg>';
  function icon(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
  var ICONS = {
    home: icon('<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>'),
    fatiha: icon('<path d="M3 6.5c3.2-1.2 6.4-.9 9 1.2 2.6-2.1 5.8-2.4 9-1.2v9.8c-3.2-1.2-6.4-.9-9 1.2-2.6-2.1-5.8-2.4-9-1.2z"/><path d="M12 7.7v9.8M6 21l12-3.4M18 21L6 17.6"/>'),
    ring: icon('<circle cx="12" cy="15" r="5.6"/><path d="M9.2 6.2L12 3.4l2.8 2.8L12 9z"/>'),
    cake: icon('<path d="M4 20h16v-7H4z"/><path d="M4 16.2c1.6 1.2 3.4 1.2 5.3 0s3.7-1.2 5.4 0 3.7 1.2 5.3 0"/><path d="M12 13V9.4"/><path d="M12 7c.9-.9.9-1.9 0-3-.9 1.1-.9 2.1 0 3z"/>'),
    pen: icon('<path d="M4 20l4.2-1.1L19.4 7.7a2 2 0 0 0-2.9-2.9L5.3 15.9z"/><path d="M14.6 6.6l2.9 2.9"/><path d="M13 20h7"/>'),
    heart: icon('<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>'),
    moon: icon('<path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.2A7.2 7.2 0 0 1 15.5 3.5z"/><path d="M18 4.5l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5z"/>'),
    plane: icon('<path d="M10.5 13.5L3 11l1.5-1.5 7.5.8 4.6-4.6a1.8 1.8 0 0 1 2.6 2.6L14.6 13l.8 7.5L14 22l-2.5-7.5z"/>'),
    coffee: icon('<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 11h1.5a2 2 0 0 1 0 4H16"/><path d="M9 3.5v2.5M12 3.5v2.5"/>'),
    henna: icon('<path d="M8.5 21v-5.2L6 12.4V8.2a1.1 1.1 0 0 1 2.2 0v3.3"/><path d="M8.2 8.2V4.6a1.1 1.1 0 0 1 2.2 0v6.2"/><path d="M10.4 4.6V3.9a1.1 1.1 0 0 1 2.2 0v6.9"/><path d="M12.6 5a1.1 1.1 0 0 1 2.2 0v6.4"/><path d="M14.8 7.6a1.1 1.1 0 0 1 2.2 0v5.2c0 3.6-1.7 5.6-2.4 8.2"/><circle cx="11.6" cy="14.6" r="1.4"/><path d="M11.6 11.6v.6M11.6 17v.6M8.9 14.6h.6M13.7 14.6h.6"/>'),
    dome: icon('<path d="M3.5 20.5h17"/><path d="M6 20.5v-7a6 6 0 0 1 12 0v7"/><path d="M12 3.5v4"/><path d="M10 20.5v-4a2 2 0 0 1 4 0v4"/>'),
    envelope: icon('<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>'),
    road: icon('<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16"/>'),
    calendar: icon('<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    check: icon('<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.7 2.7L16 9.6"/>'),
    photo: icon('<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><circle cx="9" cy="9.5" r="1.6"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4"/>'),
    pin: icon('<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    upload: icon('<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M4 15v4.5h16V15"/>')
  };
  ICONS.star = STAR;
  var SPEAKER_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  var SPEAKER_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';

  /* ---------- mihrab arch frame, sized to its element ---------- */
  function archD(w, h, i) {
    var W = w - 2 * i, r = .56 * W, rise = Math.sqrt(r * r - (r - W / 2) * (r - W / 2)), base = i + rise;
    return "M" + i + "," + (h - i) + " L" + i + "," + base + " A" + r + "," + r + " 0 0 1 " + (w / 2) + "," + i +
      " A" + r + "," + r + " 0 0 1 " + (w - i) + "," + base + " L" + (w - i) + "," + (h - i) + " Z";
  }
  function arched(box) {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg");
    s.setAttribute("class", "frame"); s.setAttribute("aria-hidden", "true");
    var p = ["fill", "l1", "l2"].map(function (c) { var x = document.createElementNS(ns, "path"); x.setAttribute("class", c); s.appendChild(x); return x; });
    box.insertBefore(s, box.firstChild);
    function draw() {
      var w = box.clientWidth, h = box.clientHeight; if (!w) return;
      s.setAttribute("viewBox", "0 0 " + w + " " + h);
      p[0].setAttribute("d", archD(w, h, 0)); p[1].setAttribute("d", archD(w, h, 8)); p[2].setAttribute("d", archD(w, h, 14));
    }
    draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(box); else addEventListener("resize", draw);
  }

  /* ---------- sound: soft effects tied to actions, silence in between. No music, no tones in sequence. ---------- */
  var S = { ctx: null, on: D.sounds !== false, master: null };
  function ac() {
    if (D.sounds === false) return null;
    if (!S.ctx) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      S.ctx = new C(); S.master = S.ctx.createGain(); S.master.gain.value = S.on ? 1 : 0; S.master.connect(S.ctx.destination);
    }
    if (S.ctx.state === "suspended") S.ctx.resume();
    return S.ctx;
  }
  var white = null;
  function noise() {
    if (white) return white;
    var c = S.ctx, n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return (white = b);
  }
  function env(g, t, peak, a, dcy) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dcy); }
  function hiss(t, freq, q, peak, a, dcy, sweepTo) {
    var c = S.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noise(); f.type = "bandpass"; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + a + dcy);
    env(g, t, peak, a, dcy); s.connect(f); f.connect(g); g.connect(S.master); s.start(t, Math.random()); s.stop(t + a + dcy + .05);
  }
  function thump(t, f0, f1, peak, dur) {   // a soft knock (pitch drops fast, no tone is held)
    var c = S.ctx, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * .8);
    env(g, t, peak, .004, dur); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + dur + .05);
  }
  function at(delay) { var c = ac(); return c ? c.currentTime + (delay || 0) : -1; }
  var lastPen = 0;
  var sfx = {
    crack: function () { var t = at(); if (t < 0) return; hiss(t, 2200, .9, .45, .003, .1); hiss(t + .05, 1500, 1.2, .3, .003, .08); thump(t, 150, 55, .3, .18); },
    paper: function (d) { var t = at(d); if (t < 0) return; hiss(t, 700, .6, .08, .2, .8, 2600); },
    whoosh: function () { var t = at(); if (t < 0) return; hiss(t, 380, .7, .07, .22, .45, 1500); },
    tap: function () { var t = at(); if (t < 0) return; hiss(t, 1900, 1.6, .16, .002, .05); thump(t, 170, 70, .16, .12); },
    sparkle: function (d) { var t = at(d); if (t < 0) return; for (var i = 0; i < 14; i++) hiss(t + i * .045 + Math.random() * .03, 5200 + Math.random() * 4200, 9, .035, .002, .14); },
    strike: function (d) { var t = at(d); if (t < 0) return; hiss(t, 3400, .9, .13, .004, .11, 1300); hiss(t + .09, 520, .5, .09, .18, .7, 300); },
    shutter: function () { var t = at(); if (t < 0) return; hiss(t, 2600, 1.1, .2, .001, .03); hiss(t + .075, 1700, 1.1, .17, .001, .05); thump(t + .075, 110, 60, .08, .06); },
    pen: function () { var now = Date.now(); if (now - lastPen < 70) return; lastPen = now; var t = at(); if (t < 0) return; hiss(t, 3600 + Math.random() * 1800, 2.2, .03, .008, .05); },
    stamp: function (d) { var t = at(d); if (t < 0) return; thump(t, 95, 42, .42, .22); hiss(t, 900, .7, .14, .002, .12); },
    key: function (d) {          // one keyboard key
      var t = at(d); if (t < 0) return; hiss(t, 3000 + Math.random() * 1500, 2.5, .09, .001, .025); thump(t + .012, 260, 120, .05, .03);
    },
    click: function (d) { var t = at(d); if (t < 0) return; hiss(t, 4200, 3, .12, .001, .02); hiss(t + .03, 1500, 2, .06, .001, .03); },
    scratch: function (dur) {     // pencil on paper while lines are drawn
      var t = at(); if (t < 0) return; for (var i = 0; i < dur * 9; i++) hiss(t + i / 9 + Math.random() * .05, 2600 + Math.random() * 2000, 3, .025, .02, .08);
    },
    crt: function () {            // an old screen switching off
      var t = at(); if (t < 0) return; hiss(t, 6000, 6, .06, .002, .25, 9000); thump(t, 90, 40, .2, .3);
    },
    doors: function () { var t = at(); if (t < 0) return; thump(t, 80, 38, .22, .5); hiss(t + .05, 200, .5, .1, .9, 1.8, 700); hiss(t + .2, 900, .4, .03, .8, 1.4, 2400); },
    rice: function (d) { var t = at(d); if (t < 0) return; for (var i = 0; i < 70; i++) { var x = Math.pow(Math.random(), 1.6) * 2.2; hiss(t + x, 2400 + Math.random() * 3200, 4, .05 * (1 - x / 2.4), .001, .025); } }
  };
  var sb = null;
  if (D.sounds !== false) {
    sb = btn("sound", null, function () {
      S.on = !S.on; ac();
      if (S.master) S.master.gain.setTargetAtTime(S.on ? 1 : 0, S.ctx.currentTime, .1);
      paintSound();
    });
    sb.hidden = true; document.body.appendChild(sb);
  }
  function paintSound() { if (!sb) return; sb.innerHTML = S.on ? SPEAKER_ON : SPEAKER_OFF; sb.setAttribute("aria-label", S.on ? T.soundOff : T.soundOn); }
  function startSound() { if (!sb) return; sb.hidden = false; paintSound(); ac(); }

  /* ---------- background ambience for as long as the invitation is open: a quiet room that fits the job (no music) ----------
     data.js ambience: "room" (built in, default) | "file.mp3" (a recorded ambience in this folder, e.g. water or birds) | "" (none) */
  var amb = null;
  function startAmbience() {
    if (D.ambience === "" || amb) return;
    var c = ac(); if (!c) return;
    var g = c.createGain(); g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(1, c.currentTime + 6); g.connect(S.master);
    amb = { g: g };
    if (D.ambience && D.ambience !== "room") {
      var a = new Audio(D.ambience); a.loop = true; amb.el = a;
      var v = c.createGain(); v.gain.value = .6; c.createMediaElementSource(a).connect(v); v.connect(g);
      var pr = a.play(); if (pr && pr.catch) pr.catch(function () {});
      return;
    }
    // the water bed: filtered noise that breathes slowly
    var s = c.createBufferSource(); s.buffer = noise(); s.loop = true;
    var hp = c.createBiquadFilter(), lp = c.createBiquadFilter(), bed = c.createGain();
    // programmer: a computer fan; engineer: a quiet office; officer: wind over the parade ground
    var F = { programmer: [60, 380, .018], engineer: [200, 1400, .009], officer: [150, 900, .016], doctor: [220, 1200, .008] }[JOB];
    hp.type = "highpass"; hp.frequency.value = F[0]; lp.type = "lowpass"; lp.frequency.value = F[1]; bed.gain.value = F[2];
    s.connect(hp); hp.connect(lp); lp.connect(bed); bed.connect(g); s.start();
    [[.09, .006], [.23, .004]].forEach(function (p) { var o = c.createOscillator(), d = c.createGain(); o.frequency.value = p[0]; d.gain.value = p[1]; o.connect(d); d.connect(bed.gain); o.start(); });
    // now and then, far away: a burst of typing / a pencil / nothing but wind
    (function event() {
      if (JOB === "programmer") { var n = 3 + Math.floor(Math.random() * 8); for (var i = 0; i < n; i++) (function (i) { var tt = c.currentTime + i * (.07 + Math.random() * .08); var s2 = c.createBufferSource(), f2 = c.createBiquadFilter(), e2 = c.createGain(); s2.buffer = noise(); f2.type = "bandpass"; f2.frequency.value = 2800; f2.Q.value = 2; e2.gain.setValueAtTime(.0001, tt); e2.gain.exponentialRampToValueAtTime(.012, tt + .002); e2.gain.exponentialRampToValueAtTime(.0001, tt + .03); s2.connect(f2); f2.connect(e2); e2.connect(g); s2.start(tt, Math.random()); s2.stop(tt + .05); })(i); }
      if (JOB === "engineer") { for (var j = 0; j < 6; j++) { var tt = c.currentTime + j * .09, s3 = c.createBufferSource(), f3 = c.createBiquadFilter(), e3 = c.createGain(); s3.buffer = noise(); f3.type = "bandpass"; f3.frequency.value = 3200 + Math.random() * 1500; f3.Q.value = 3; e3.gain.setValueAtTime(.0001, tt); e3.gain.exponentialRampToValueAtTime(.006, tt + .02); e3.gain.exponentialRampToValueAtTime(.0001, tt + .08); s3.connect(f3); f3.connect(e3); e3.connect(g); s3.start(tt, Math.random()); s3.stop(tt + .1); } }
      if (JOB === "doctor") { hiss(c.currentTime + .05, 700, .6, .035, .25, .7, 2200); if (Math.random() < .5) hiss(c.currentTime + 1.1, 1800, 1.4, .03, .003, .06); }   // a clipboard page turns, a pen clicks
      amb.timer = setTimeout(event, 2500 + Math.random() * 6000);
    })();
    if (JOB === "officer") [[.05, .008], [.13, .005]].forEach(function (p) { var o = c.createOscillator(), d = c.createGain(); o.frequency.value = p[0]; d.gain.value = p[1]; o.connect(d); d.connect(bed.gain); o.start(); });
  }
  document.addEventListener("visibilitychange", function () {   // silence when the tab is in the background
    if (!S.ctx) return;
    if (document.hidden) { S.ctx.suspend(); if (amb && amb.el) amb.el.pause(); }
    else if (opened) { S.ctx.resume(); if (amb && amb.el) amb.el.play().catch(function () {}); }
  });

  /* ---------- ambient gold stars ---------- */
  if (!reduce) {
    var dust = document.getElementById("dust");
    for (var p = 0; p < 10; p++) {
      var m = svg(STAR, "mote"), sz = 8 + Math.random() * 10;
      m.style.left = (Math.random() * 100) + "%"; m.style.width = m.style.height = sz + "px";
      m.style.animationDuration = (16 + Math.random() * 14) + "s"; m.style.animationDelay = (-Math.random() * 30) + "s";
      dust.appendChild(m);
    }
  }

  /* ---------- rice, petals and gold toss ---------- */
  var cv = document.getElementById("burst"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; }
  fit(); addEventListener("resize", fit);
  function toss() {
    if (reduce) return;
    var cols = ["#F3D3D0", "#E7B7B2", "#F6EBD5", "#D9B86C", "#B8914A"];
    for (var i = 0; i < 130; i++) {
      var rice = i % 3 === 0;
      bits.push({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight + 10, vx: (Math.random() - .5) * 11, vy: -(11 + Math.random() * 9),
        r: rice ? 2.2 : 4 + Math.random() * 4, rice: rice, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: rice ? "#FFFDF6" : cols[i % cols.length] });
    }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) {
      b.vy += .28; b.vx *= .985; if (b.vy > 2.4 && !b.rice) { b.vy = 2.4; b.x += Math.sin(b.a) * 1.2; }
      b.x += b.vx; b.y += b.vy; b.a += b.va;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a); cx.fillStyle = b.c;
      cx.beginPath(); cx.ellipse(0, 0, b.r, b.rice ? b.r * 2.2 : b.r * .65, 0, 0, 7); cx.fill(); cx.restore();
    });
    bits = bits.filter(function (b) { return b.y < innerHeight + 40; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  var app = document.getElementById("app");
  var start = new Date(D.date).getTime(), end = start + (D.durationHours || 4) * 36e5;
  var phase = Date.now() >= end ? "after" : (new Date().toDateString() === new Date(start).toDateString() || Date.now() >= start) ? "today" : "before";

  /* ================= the opening, full screen, one per job =================
     programmer: a terminal; Run merges the couple, then the screen switches off like an old monitor.
     engineer: a blueprint; Approve draws the hall, stamps it, and we walk in through its door.
     officer: a classified file; its cover swings open like a door. */
  var gate = el("div", "gate g-" + JOB), opened = false, runBtn = btn("run", T.run, openGate);
  runBtn.setAttribute("aria-label", T.tapSeal);
  var playIn = function () {};
  if (JOB === "programmer") (function () {
    var bar = el("div", "tbar"); add(bar, el("i"), el("i"), el("i"), el("span", null, "~/wedding — zsh"));
    var log = el("div", "tlog");
    add(gate, bar, log, runBtn);
    var lines = [
      ["$ ", "whoami"], ["", GUEST ? GUEST : (L === "ar" ? "ضيف عزيز" : "dear guest"), "ok"],
      ["$ ", "cat invitation.json"],
      ["", "{"], ["", '  "groom": "' + D.groom + '",'], ["", '  "bride": "' + D.bride + '",'], ["", '  "date": "' + String(D.date).slice(0, 10) + '",'], ["", '  "status": "pending_merge"'], ["", "}"],
      ["$ ", "git merge " + D.bride + "‎ --into " + D.groom + "‎"]
    ];
    function line(p, txt, cls) { var r = el("div", "ln " + (cls || "")); if (p) r.appendChild(el("b", "pr", p)); var s = el("span", null, ""); r.appendChild(s); log.appendChild(r); return s; }
    var i = 0;
    (function next() {
      if (i >= lines.length) { log.appendChild(el("span", "caret", "▌")); runBtn.classList.add("ready"); return; }
      var L0 = lines[i++], s = line(L0[0], "", L0[2]);
      if (L0[0] === "$ " && !reduce) { var k = 0; (function type() { s.textContent = L0[1].slice(0, ++k); if (k < L0[1].length) setTimeout(type, 45); else setTimeout(next, 260); })(); }
      else { s.textContent = L0[1]; setTimeout(next, reduce ? 0 : 70); }
    })();
    playIn = function (done) {
      var c = log.querySelector(".caret"); if (c) c.remove();
      var out = [["→ ", L === "ar" ? "Resolving: الأهل موافقين" : "Resolving families"], ["→ ", L === "ar" ? "Installing: مودة ورحمة" : "Installing: love & mercy"],
        ["→ ", L === "ar" ? "Merging: قلبين في بيت واحد" : "Merging two hearts"], ["✔ ", L === "ar" ? "Build succeeded · مبروك 💍" : "Build succeeded · mabrouk 💍", "ok big"]];
      out.forEach(function (o, k) { setTimeout(function () { var s = line(o[0], "", o[2]); s.textContent = o[1] + (o[2] ? "" : "  ✓"); sfx.key(); log.scrollTop = 1e6; }, (reduce ? 50 : 380) * (k + 1)); });
      setTimeout(function () { sfx.crt(); gate.classList.add("off"); }, (reduce ? 300 : 380 * 5 + 300));
      setTimeout(done, reduce ? 500 : 380 * 5 + 700);
    };
  })();
  if (JOB === "engineer") (function () {
    var sheet = el("div", "sheet");
    var plan = svg('<svg viewBox="0 0 300 260" fill="none"><g class="draw">' +
      '<path d="M20 240h260"/><path d="M40 240V130h220v110"/><path d="M34 130h232"/><path d="M105 130a45 45 0 0 1 90 0"/><path d="M118 130a32 32 0 0 1 64 0"/><path d="M150 85v-12"/><circle cx="150" cy="70" r="3"/>' +
      '<path d="M122 240v-62a28 28 0 0 1 56 0v62"/><path d="M150 150v90"/>' +
      '<path d="M62 225v-45a14 14 0 0 1 28 0v45zM210 225v-45a14 14 0 0 1 28 0v45z"/><path d="M76 166v59M224 166v59"/>' +
      '<path d="M40 252h220M40 247v10M260 247v10"/></g>' +
      '<text x="150" y="258" class="dim">' + (L === "ar" ? "٢٢٫٠٠ م" : "22.00 m") + '</text></svg>', "plan");
    var block = el("div", "titleblock");
    add(block, el("p", "tb-k", T.heroTag), el("p", "tb-n", D.groom + " & " + D.bride), el("p", "tb-d", D.dateText), GUEST ? el("p", "tb-to", T.to + ": " + GUEST) : null);
    var stamp = el("div", "approved", L === "ar" ? "معتمد" : "APPROVED");
    add(sheet, el("div", "grid"), plan, stamp, block);
    add(gate, sheet, runBtn);
    runBtn.classList.add("ready");
    playIn = function (done) {
      gate.classList.add("drawing"); sfx.scratch(reduce ? .2 : 1.8);
      setTimeout(function () { gate.classList.add("stamped"); sfx.stamp(); }, reduce ? 200 : 2000);
      setTimeout(function () { gate.classList.add("enter"); sfx.doors(); }, reduce ? 400 : 2900);
      setTimeout(done, reduce ? 500 : 3300);
    };
  })();
  if (JOB === "doctor") (function () {
    // a prescription pad: the doctor signs, the clinic stamps it, the sheet tears off and the invitation is under it
    var pad = el("div", "rx"), sheet = el("div", "rx-sheet");
    var top = el("div", "rx-top"); add(top, el("b", "rx-dr", (L === "ar" ? "د. " : "Dr. ") + D.groom), el("small", null, T.heroTag));
    var lines = L === "ar"
      ? [["الاسم", GUEST || "ضيف عزيز"], ["التشخيص", "فرحة مزمنة 😄"], ["العلاج", "حضور فرح " + D.groom + " و" + D.bride], ["الجرعة", D.dateText + "، مرة واحدة في العمر"]]
      : [["Name", GUEST || "Dear guest"], ["Diagnosis", "Chronic happiness 😄"], ["Treatment", "Attend " + D.groom + " & " + D.bride + "'s wedding"], ["Dose", D.dateText + ", once in a lifetime"]];
    var body = el("div", "rx-body"); body.appendChild(el("span", "rx-sym", "℞"));
    lines.forEach(function (l, k) { var p = el("p", "rx-line"); p.style.setProperty("--i", k); add(p, el("small", null, l[0]), el("span", null, l[1])); body.appendChild(p); });
    var sign = svg('<svg viewBox="0 0 220 70"><path d="M8 52c14-30 26-40 30-30s-12 30-4 30 18-36 26-36-6 34 4 34 14-22 22-22 4 18 12 18 10-14 18-14 6 10 14 10 22-6 40-12M150 30l40 2" fill="none" stroke="#1B3E8A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>', "rx-sign");
    var stamp = el("div", "rx-stamp"); stamp.innerHTML = EMBLEMS.doctor; stamp.appendChild(el("b", null, L === "ar" ? "تُصرف فورًا" : "Dispense now"));
    add(sheet, top, body, add(el("div", "rx-foot"), sign, stamp));
    add(pad, sheet);
    add(gate, el("div", "rx-under"), pad, runBtn);
    runBtn.classList.add("ready");
    playIn = function (done) {
      gate.classList.add("sign");
      var k = reduce ? .2 : 1, n = 0, pen = setInterval(function () { sfx.pen(); if (++n > 16) clearInterval(pen); }, 70);
      setTimeout(function () { gate.classList.add("stamped"); sfx.stamp(); }, 1500 * k);
      setTimeout(function () { gate.classList.add("open"); sfx.paper(); }, 2300 * k);
      setTimeout(done, 3100 * k);
    };
  })();
  if (JOB === "officer") (function () {
    var cover = el("div", "cover"), inside = el("div", "inside");
    add(cover, el("p", "o-classified", T.wedding), el("p", "o-no", L === "ar" ? "ملف رقم ١٦ / ٤ / ٢٠٢٧" : "File 16/4/2027"),
      el("div", "o-emblem"), el("p", "o-sub", L === "ar" ? "إشارة عاجلة بخصوص زفاف" : "Urgent: regarding the wedding of"),
      el("h1", "o-names", D.groom + " & " + D.bride), GUEST ? el("p", "o-to", T.to + ": " + GUEST) : null, el("span", "o-strap"));
    cover.querySelector(".o-emblem").innerHTML = EMBLEMS.officer;
    add(inside, el("p", null, T.heroTag));
    add(gate, inside, cover, runBtn);
    runBtn.classList.add("ready");
    playIn = function (done) {
      sfx.stamp(); sfx.paper(.15);
      gate.classList.add("open");
      setTimeout(done, reduce ? 300 : 1300);
    };
  })();
  app.appendChild(gate);
  function openGate() {
    if (opened) return; opened = true;
    startSound(); runBtn.disabled = true; gate.classList.add("go");
    playIn(function () {
      showPage(); startAmbience(); sfx.sparkle(.4);
      setTimeout(function () { gate.classList.add("done"); }, 900);
      setTimeout(function () { gate.remove(); }, 2200);
    });
  }

  /* ================= the scrolling invitation ================= */
  var page = el("main", "page"), secs = [];
  app.appendChild(page);
  function section(id, cls) { var s = el("section", "sec " + (cls || "")); s.id = "s-" + id; page.appendChild(s); secs.push({ id: id, el: s }); return s; }
  function head(s, kicker, title) { add(s, el("p", "kicker rv", kicker), title ? el("h2", "h rv", title) : null); }
  function showPage() {
    page.classList.add("on");
    setTimeout(function () { nav.classList.add("on"); }, 2600);
    onScroll();
  }

  /* ---- 1. the invitation card ---- */
  (function () {
    var s = section("invite", "hero"), c = el("div", "arched invite"), inner = el("div", "inner reveal");
    var names = el("h2", "names foil");
    add(names, document.createTextNode(D.bride), el("span", "amp", "&"), document.createTextNode(D.groom));
    var rule = el("div", "rule"); rule.innerHTML = STAR;
    add(inner, el("p", "hero-tag", T.heroTag), el("p", "bism", D.bismillah), D.hosts ? el("p", "hosts", D.hosts) : null, el("p", "lead", D.invite), names, rule,
      el("p", "when", D.dateText), el("p", "soft", (D.timeText || "") + (D.venue ? " · " + D.venue.name : "")),
      GUEST ? el("p", "for-you", T.forYou + " " + GUEST) : null);
    add(c, inner, svg(STAR, "corner-star s1"), svg(STAR, "corner-star s2"));
    var cue = btn("cue", null, function () { sfx.whoosh(); jump(1); });
    add(cue, el("span", null, T.scroll), svg('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 9l6 6 6-6"/></svg>'));
    add(s, c, cue);
    arched(c);
  })();

  /* ---- 2. the couple ---- */
  if (D.couple) (function () {
    var s = section("couple");
    head(s, T.coupleKicker);
    var pair = el("div", "pair");
    function person(who, label, name, side) {
      var p = D.couple[who] || {}, f = el("figure", "person rv " + side), pic = el("div", "portrait");
      if (p.photo) { var im = el("img"); im.src = p.photo; im.alt = name; im.loading = "lazy"; pic.appendChild(im); }
      else { pic.classList.add("mono-pic"); pic.innerHTML = EMBLEMS[JOB]; pic.appendChild(el("b", null, name.charAt(0))); }
      add(f, pic, el("small", "label", label), el("h3", "pname foil", name), p.line ? el("p", "soft line", p.line) : null, p.about ? el("p", "about", p.about) : null);
      return f;
    }
    add(pair, person("groom", T.groomLabel, D.groom, "from-start"), svg(STAR, "knot rv"), person("bride", T.brideLabel, D.bride, "from-end"));
    s.appendChild(pair);
    s._enter = function () { sfx.whoosh(); };
  })();

  /* ---- 3. the road to the wedding day ---- */
  var road = null;
  if (D.story && D.story.length) (function () {
    var s = section("story");
    head(s, T.storyKicker, T.storyTitle);
    var box = el("div", "road"), ns = "http://www.w3.org/2000/svg";
    var sv = document.createElementNS(ns, "svg"); sv.setAttribute("class", "road-svg"); sv.setAttribute("aria-hidden", "true");
    var track = document.createElementNS(ns, "path"), trail = document.createElementNS(ns, "path");
    track.setAttribute("class", "track"); trail.setAttribute("class", "trail"); sv.appendChild(track); sv.appendChild(trail);
    var walker = svg(WALKERS[JOB], "walker");
    add(box, sv, walker);
    var items = D.story.concat([{ date: D.date, icon: "dome", title: T.finalTitle, text: T.finalText, dateText: D.dateText, last: true }]);
    var stops = [];
    items.forEach(function (it, k) {
      if (k) {
        var a = items[k - 1].date, b = it.date;
        if (a && b) box.appendChild(el("span", "gap", later(day(a), day(b))));
      }
      var st = el("div", "stop " + (it.last ? "final" : k % 2 ? "side-b" : "side-a"));
      var pin = svg(ICONS[it.icon] || STAR, "pin");
      var note = el("div", "note");
      add(note, el("time", null, (JOB === "programmer" ? (it.last ? "HEAD → main · " : "commit " + hashOf(it.title + k) + " · ") : JOB === "officer" ? "بند " + num(k + 1) + " · " : JOB === "doctor" ? (L === "ar" ? "زيارة " : "Visit ") + num(k + 1) + " · " : "") + (it.dateText || (it.date ? fmtDate(day(it.date)) : ""))), el("h3", null, it.title), it.text ? el("p", null, it.text) : null);
      if (it.place) {
        var pl = el("p", "where"); add(pl, svg(ICONS.pin), document.createTextNode(it.place + (it.time ? " · " + it.time : "")));
        if (it.map) { pl.appendChild(document.createTextNode(" ")); pl.appendChild(link("where-map", T.map, it.map)); }
        note.appendChild(pl);
      }
      if (it.photo) { var im = el("img"); im.src = it.photo; im.alt = it.title; im.loading = "lazy"; note.appendChild(im); }
      add(st, pin, note); box.appendChild(st);
      stops.push({ el: st, pin: pin, y: 0, here: false, last: !!it.last });
    });
    s.appendChild(box);

    var samples = [], total = 0, lastY = -1;
    function centre(n) { var a = n.getBoundingClientRect(), b = box.getBoundingClientRect(); return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 }; }
    function layout() {
      var w = box.clientWidth, h = box.clientHeight; if (!w) return;
      sv.setAttribute("viewBox", "0 0 " + w + " " + h);
      var pts = [{ x: w / 2, y: 0 }].concat(stops.map(function (st) { var c = centre(st.pin); st.y = c.y; return c; }));
      var d = "M" + pts[0].x + "," + pts[0].y;
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i], dy = (b.y - a.y) * .55;
        d += " C" + a.x + "," + (a.y + dy) + " " + b.x + "," + (b.y - dy) + " " + b.x + "," + b.y;
      }
      track.setAttribute("d", d); trail.setAttribute("d", d);
      total = trail.getTotalLength();
      trail.style.strokeDasharray = total + " " + total;
      trail.style.strokeDashoffset = total - Math.min(cur, total);
      samples = [];
      for (var k = 0; k <= 240; k++) { var l = total * k / 240; samples.push({ l: l, p: trail.getPointAtLength(l) }); }
      cur = Math.min(cur, total); lastY = -1; progress();
    }
    function progress() {
      if (!samples.length) return;
      var r = box.getBoundingClientRect(), ph = page.clientHeight;
      var y = reduce ? 1e9 : ph * .62 - r.top;
      if (Math.abs(y - lastY) < 1) return; lastY = y;
      var hit = samples[0];
      for (var i = 0; i < samples.length; i++) { if (samples[i].p.y <= y) hit = samples[i]; else break; }
      target = y > 0 ? hit.l : 0;
      if (reduce) { cur = target; draw(); return; }
      if (!moving) { moving = true; requestAnimationFrame(glide); }
    }
    // the drawn road and the walking star glide towards the scroll position instead of jumping to it
    // time based, so it feels the same on 60 Hz and 120 Hz screens: eases in, never faster than 260 px a second
    var cur = 0, target = 0, moving = false, last = 0;
    function glide(now) {
      var dt = Math.min(64, last ? now - last : 16.7); last = now;
      var d = target - cur, ease = Math.abs(d) * (1 - Math.pow(.965, dt / 16.7));
      var step = Math.min(Math.max(ease, .02 * dt), .26 * dt);
      cur = Math.abs(d) <= step ? target : cur + Math.sign(d) * step;
      draw();
      if (cur !== target) requestAnimationFrame(glide); else { moving = false; last = 0; }
    }
    function draw() {
      var p = trail.getPointAtLength(cur);
      trail.style.strokeDashoffset = total - cur;
      walker.style.transform = "translate(" + p.x + "px," + p.y + "px)";
      walker.classList.toggle("show", cur > 1 && cur < total - 2);
      stops.forEach(function (st) {
        if (!st.here && p.y >= st.y - 4) {
          st.here = true; st.el.classList.add("here");
          if (st.last) { sfx.sparkle(); box.classList.add("arrived"); } else sfx.tap();
        }
      });
    }
    road = { layout: layout, progress: progress };
    if (window.ResizeObserver) new ResizeObserver(layout).observe(box); else addEventListener("resize", layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  })();

  function hashOf(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return ("0000000" + h.toString(16)).slice(-7); }
  function later(a, b) {
    var m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() - (b.getDate() < a.getDate() ? 1 : 0);
    if (m < 1) return T.days;
    var y = Math.floor(m / 12), r = m % 12;
    if (L === "en") {
      var e = [];
      if (y) e.push(y + (y > 1 ? " years" : " year"));
      if (r) e.push(r + (r > 1 ? " months" : " month"));
      return e.join(", ") + " later";
    }
    function yr(n) { return n === 1 ? "سنة" : n === 2 ? "سنتين" : num(n) + (n <= 10 ? " سنين" : " سنة"); }
    function mo(n) { return n === 1 ? "شهر" : n === 2 ? "شهرين" : num(n) + (n <= 10 ? " شهور" : " شهر"); }
    var parts = [];
    if (y) parts.push(yr(y));
    if (r) parts.push(mo(r));
    return "بعد " + parts.join(" و");
  }

  /* ---- 4. verse + duaa, the lanterns light ---- */
  var chosen = "", word = "";
  (function () {
    var s = section("verse", "verse-sec");
    var lan = el("div", "lanterns");
    var lamps = [0, 1, 2].map(function (k) { var l = svg(LAMPS[JOB], "lantern"); l.style.marginTop = [0, -18, 6][k] + "px"; lan.appendChild(l); return l; });
    var c = el("div", "arched verse-card"), inner = el("div", "inner");
    var verse = el("p", "verse"), words = (D.verse || "").split(/\s+/).filter(Boolean).map(function (w) { var sp = el("span", null, w); verse.appendChild(sp); return sp; });
    var ref = el("p", "ref", D.verseRef ? "﴿ " + D.verseRef + " ﴾" : "");
    add(inner, el("p", "kicker", T.verseKicker), verse, ref); c.appendChild(inner);
    var du = el("div", "duaa"), opts = el("div", "opts"), amen = el("p", "amen");
    (D.duaas || []).forEach(function (txt) {
      var b = btn("opt", txt, function () {
        opts.querySelectorAll(".opt").forEach(function (o) { o.classList.toggle("sel", o === b); });
        var first = !chosen; chosen = txt; amen.textContent = T.amen;
        if (!first) { sfx.tap(); return; }
        lamps.forEach(function (l, k) {
          setTimeout(function () { l.classList.add("lit"); }, k * 420);
          sfx[JOB === "programmer" ? "key" : JOB === "engineer" ? "click" : JOB === "doctor" ? "tap" : "stamp"](k * .42);
        });
      });
      opts.appendChild(b);
    });
    add(du, el("h3", "h", T.duaaTitle), opts, amen, wordsBox());
    add(s, lan, c, du);
    arched(c);
    s._enter = function () {
      var step = reduce ? 0 : 170;
      words.forEach(function (w, k) { setTimeout(function () { w.classList.add("in"); }, 300 + k * step); });
      var t = 300 + words.length * step + 400;
      setTimeout(function () { ref.classList.add("in"); }, t);
      setTimeout(function () { du.classList.add("in"); }, t + 500);
    };
  })();

  /* guests write a few words to the couple; kept in a JSON file in the couple's Drive (Apps Script, see README) */
  function wordsBox() {
    var M = D.messages; if (!M) return null;
    var key = "zikra-word:" + (D.title || D.bride + D.groom), box = el("div", "words");
    var who = el("input", "field small-field"); who.placeholder = T.wordName; who.maxLength = 40; who.value = GUEST;
    var ta = el("textarea", "word-ta"); ta.placeholder = T.wordPh; ta.maxLength = 500; ta.rows = 4;
    ta.addEventListener("input", sfx.pen); who.addEventListener("input", sfx.pen);
    var done = el("p", "word-done"), send = btn("cta solid", T.wordSend, submit);
    add(box, el("h3", "h", T.wordTitle), el("p", "soft", M.script ? T.wordSub : ""), who, ta, send, done);
    var saved = store(key);
    if (saved && saved.text) { word = saved.text; finished(saved.sent); }
    function submit() {
      var text = ta.value.trim(), name = who.value.trim();
      if (!text) { ta.classList.remove("shake"); void ta.offsetWidth; ta.classList.add("shake"); ta.focus(); return; }
      if (!name) { who.classList.remove("shake"); void who.offsetWidth; who.classList.add("shake"); who.focus(); return; }
      word = text; send.disabled = true;
      var payload = JSON.stringify({ name: name, text: text, duaa: chosen });
      var ok = function (sent) { store(key, { text: text, sent: sent }); sfx.paper(); sfx.sparkle(.3); finished(sent); };
      if (!M.script) return ok(false);
      // Apps Script answers with a redirect and no CORS headers: send it "no-cors" (the reply cannot be read, the write still happens)
      fetch(M.script, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: payload })
        .then(function () { ok(true); }).catch(function () { send.disabled = false; ok(false); });
    }
    function finished(sent) {
      who.hidden = ta.hidden = send.hidden = true;
      var q = el("blockquote", "word-sent", word);
      done.innerHTML = ""; add(done, q, document.createTextNode(sent ? T.wordDone : T.wordLocal));
      box.classList.add("sent");
    }
    return box;
  }

  /* ---- 5. the day + venue ---- */
  (function () {
    var s = section("day");
    head(s, T.theDay, D.dateText);
    s.appendChild(el("p", "soft rv", D.timeText));
    var clock = el("div", "clock rv");
    var cells = ["d", "h", "m", "s"].map(function (k) { var c = el("div"), b = el("b", null, "--"); add(c, b, el("small", null, T[k])); clock.appendChild(c); return b; });
    if (phase === "before") s.appendChild(clock); else s.appendChild(el("p", "h foil big rv", phase === "after" ? T.done : T.today));
    var v = D.venue;
    if (v) {
      var place = el("div", "place rv");
      if (v.mapQuery) {
        var mf = el("div", "mapframe"), ifr = el("iframe");
        ifr.src = "https://maps.google.com/maps?q=" + encodeURIComponent(v.mapQuery) + "&z=15&output=embed";
        ifr.loading = "lazy"; ifr.title = v.name; ifr.referrerPolicy = "no-referrer-when-downgrade";
        mf.appendChild(ifr); place.appendChild(mf);
      }
      add(place, el("p", "soft", T.at), el("h3", "h", v.name), el("p", "soft", v.address));
      if (v.notes && v.notes.length) {
        var ul = el("ul", "notes");
        v.notes.forEach(function (n) { var li = el("li"); add(li, svg(STAR), document.createTextNode(n)); ul.appendChild(li); });
        place.appendChild(ul);
      }
      var row = el("div", "row");
      if (v.map) row.appendChild(link("cta small", T.map, v.map));
      if (phase !== "after") row.appendChild(btn("cta small", T.calendar, ics));
      place.appendChild(row);
      s.appendChild(place);
    }
    if (D.dress) { var dress = el("p", "dress rv"); add(dress, el("b", null, T.dress + " "), document.createTextNode(D.dress)); s.appendChild(dress); }
    function tick() {
      var left = Math.max(0, start - Date.now());
      if (!left) { clock.replaceWith(el("p", "h foil big", T.today)); clearInterval(timer); return; }
      var t = [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60, Math.floor(left / 1e3) % 60];
      cells.forEach(function (c, k) { c.textContent = k ? pad(t[k]) : num(t[k]); });
    }
    var timer = null;
    if (phase === "before") { tick(); timer = setInterval(tick, 1000); }
  })();

  /* ---- 6. RSVP, answered with a stamped guest card ---- */
  (function () {
    var s = section("rsvp");
    if (phase === "after") { head(s, T.nav.rsvp, null); s.appendChild(el("p", "blessing rv", T.thanks)); return; }
    var key = "zikra-rsvp:" + (D.title || D.bride + D.groom);
    var r = D.rsvp || {}, max = parseInt(Q.get("n"), 10) || r.max || 6;
    var form = el("div", "rsvp-form"), ticketBox = el("div", "ticket-box");
    add(form, el("h2", "h rv", T.rsvpTitle), el("p", "soft rv", T.rsvpSub));
    var name = el("input", "field rv"); name.placeholder = T.name; name.autocomplete = "name"; name.maxLength = 40; name.value = GUEST;
    name.addEventListener("input", sfx.pen);
    var n = 1, out = el("output"), minus = btn(null, "−", function () { set(n - 1); sfx.tap(); }), plus = btn(null, "+", function () { set(n + 1); sfx.tap(); });
    minus.setAttribute("aria-label", "-"); plus.setAttribute("aria-label", "+");
    function set(v) { n = Math.max(1, Math.min(max, v)); out.innerHTML = ""; add(out, el("b", null, num(n)), document.createTextNode(T.guests)); minus.disabled = n <= 1; plus.disabled = n >= max; }
    set(1);
    var stepper = el("div", "stepper rv"); add(stepper, minus, out, plus);
    add(form, name, stepper, btn("cta solid rv", T.yes, function () { send(true); }), btn("link rv", T.no, function () { send(false); }));
    add(s, form, ticketBox);

    function send(ok) {
      var who = name.value.trim();
      if (!who) { name.classList.remove("shake"); void name.offsetWidth; name.classList.add("shake"); name.focus(); return; }
      var msg = (ok ? r.yesMessage : r.noMessage) || "";
      msg = msg.replace(/\{name\}/g, who).replace(/\{n\}/g, n).replace(/\{duaa\}/g, chosen || (D.duaas && D.duaas[0]) || "");
      if (word && !/\{word\}/.test(msg) && !(D.messages && D.messages.script)) msg += "\n" + word;
      msg = msg.replace(/\{word\}/g, word);
      if (r.whatsapp) {
        var a = el("a"); a.href = "https://wa.me/" + r.whatsapp + "?text=" + encodeURIComponent(msg); a.target = "_blank"; a.rel = "noopener";
        document.body.appendChild(a); a.click(); a.remove();
      }
      var rep = { ok: ok, name: who, n: n };
      store(key, rep); ticket(rep, true);
    }
    function ticket(rep, fresh) {
      form.hidden = true; ticketBox.innerHTML = "";
      var t = el("div", "ticket" + (rep.ok ? "" : " regret"));
      add(t, el("small", "tk-label", T.ticket), el("b", "tk-name foil", rep.name),
        rep.ok ? el("span", "tk-n", num(rep.n) + " " + (rep.n > 1 ? T.persons : T.person)) : null,
        add(el("div", "tk-stub"), el("span", "tk-when", D.dateText), el("span", "tk-place", (D.timeText || "") + (D.venue ? " · " + D.venue.name : ""))));
      var st = el("span", "stamp"); st.innerHTML = STAR; st.appendChild(el("em", null, rep.ok ? T.waiting : "🤍"));
      t.querySelector(".tk-stub").appendChild(st);
      if (rep.ok) t.appendChild(qrBlock(rep));
      add(ticketBox, el("h2", "h", rep.ok ? T.seeYou : T.rsvpTitle), rep.ok ? null : el("p", "soft", T.sorry), t, btn("link", T.change, function () { ticketBox.innerHTML = ""; form.hidden = false; name.value = rep.name; set(rep.n); }));
      if (fresh) {
        t.classList.add("fresh"); sfx.paper(); sfx.stamp(.55);
        if (rep.ok) setTimeout(function () { toss(); sfx.rice(); }, 700);
      }
    }
    var saved = store(key);
    if (saved && saved.name) ticket(saved, false);
    // the guest's entry pass: readable by any phone camera at the door
    function qrBlock(rep) {
      var code = "ZK-" + hash(rep.name + "|" + rep.n + "|" + D.title).toUpperCase();
      var text = (D.title || D.bride + " & " + D.groom) + "\n" + rep.name + "\n" + rep.n + " " + (rep.n > 1 ? T.persons : T.person) + "\n" + D.dateText + "\n" + code;
      var b = el("div", "tk-qr");
      if (window.qrcode) {
        var qr = window.qrcode(0, "M"); window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs["UTF-8"];
        qr.addData(text, "Byte"); qr.make();
        var box = el("div", "qr"); box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); b.appendChild(box);
      }
      add(b, el("b", "qr-code", code), el("small", null, T.qrHint));
      return b;
    }
    function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36).slice(-5); }
  })();

  /* ---- 7. live photo album from Google Drive ---- */
  var G = D.gallery;
  if (G) (function () {
    var s = section("gallery");
    head(s, T.galleryKicker, T.galleryTitle);
    var drive = G.apiKey && G.folder || G.script;
    if (drive) { var st = el("p", "live rv"); add(st, el("i"), document.createTextNode(T.live)); s.appendChild(st); }
    if (G.upload) { var up = link("cta small rv", null, G.upload); add(up, svg(ICONS.upload), document.createTextNode(" " + T.upload)); s.appendChild(up); }
    var grid = el("div", "album"), empty = el("div", "album-empty rv");
    add(empty, el("div", "ph"), el("div", "ph"), el("div", "ph"), el("p", "soft", T.empty));
    add(s, empty, grid);
    var list = [], seen = {};

    function folderId(f) { var m = String(f).match(/folders\/([\w-]+)/) || String(f).match(/[?&]id=([\w-]+)/); return m ? m[1] : String(f).trim(); }
    function src(ph, w) { return ph.file || "https://drive.google.com/thumbnail?id=" + ph.id + "&sz=w" + w; }
    function fetchList() {
      if (G.script) return fetch(G.script).then(function (r) { return r.json(); }).then(function (a) { return a.map(function (f) { return { id: f.id, t: f.time || f.createdTime || "" }; }); });
      var q = "'" + folderId(G.folder) + "' in parents and trashed=false and mimeType contains 'image/'";
      var url = "https://www.googleapis.com/drive/v3/files?q=" + encodeURIComponent(q) + "&orderBy=createdTime%20desc&pageSize=500&fields=" +
        encodeURIComponent("files(id,createdTime)") + "&key=" + encodeURIComponent(G.apiKey);
      return fetch(url).then(function (r) { if (!r.ok) throw new Error("drive " + r.status); return r.json(); })
        .then(function (j) { return (j.files || []).map(function (f) { return { id: f.id, t: f.createdTime }; }); });
    }
    function tile(ph, fresh) {
      var f = el("button", "shot" + (fresh ? " fresh" : "")); f.type = "button";
      var im = el("img"); im.loading = "lazy"; im.alt = ""; im.src = src(ph, 700);
      im.onerror = function () { if (ph.id && !im._fb) { im._fb = true; im.src = "https://lh3.googleusercontent.com/d/" + ph.id + "=w700"; } else { f.remove(); var j = list.indexOf(ph); if (j >= 0) list.splice(j, 1); if (!list.length) empty.hidden = false; } };
      im.onload = function () { f.classList.add("ok"); };
      f.appendChild(im);
      f.onclick = function () { lightbox(list.indexOf(ph)); };
      return f;
    }
    function render(items, first) {
      var fresh = items.filter(function (ph) { return !seen[ph.id || ph.file]; });
      if (!fresh.length) return;
      fresh.forEach(function (ph) { seen[ph.id || ph.file] = 1; });
      list = first ? list.concat(fresh) : fresh.concat(list);
      empty.hidden = true;
      if (first) { fresh.forEach(function (ph) { grid.appendChild(tile(ph, false)); }); return; }
      fresh.slice().reverse().forEach(function (ph, k) { setTimeout(function () { grid.insertBefore(tile(ph, true), grid.firstChild); sfx.shutter(); }, k * 450); });
      toast(T.newPhotos);
    }
    if (G.photos && G.photos.length) render(G.photos.map(function (f) { return { file: f }; }), true);
    if (drive) {
      var loaded = false;
      var pull = function () { fetchList().then(function (items) { render(items, !loaded); loaded = true; }).catch(function (e) { console.warn("[album]", e); }); };
      pull();
      setInterval(function () { if (document.visibilityState === "visible") pull(); }, Math.max(15, G.refreshSeconds || 45) * 1000);
    }

    /* lightbox */
    var lb = el("div", "lb"), big = el("img"), count = el("span", "lb-n"), idx = 0;
    lb.hidden = true; lb.setAttribute("role", "dialog");
    var x = btn("lb-x", "×", closeLb); x.setAttribute("aria-label", T.close);
    var pv = btn("lb-p", L === "ar" ? "›" : "‹", function () { show(idx - 1); }); pv.setAttribute("aria-label", T.prev);
    var nx = btn("lb-q", L === "ar" ? "‹" : "›", function () { show(idx + 1); }); nx.setAttribute("aria-label", T.next);
    add(lb, big, x, pv, nx, count); document.body.appendChild(lb);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    var sx = null;
    lb.addEventListener("pointerdown", function (e) { sx = e.clientX; });
    lb.addEventListener("pointerup", function (e) { if (sx == null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) show(idx + ((dx < 0) === (L !== "ar") ? 1 : -1)); });
    addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") show(idx + (L === "ar" ? -1 : 1));
      if (e.key === "ArrowLeft") show(idx + (L === "ar" ? 1 : -1));
    });
    function show(i) { if (!list.length) return; idx = (i + list.length) % list.length; big.src = src(list[idx], 1800); count.textContent = num(idx + 1) + " / " + num(list.length); }
    function lightbox(i) { show(i); lb.hidden = false; sfx.paper(); x.focus(); }
    function closeLb() { lb.hidden = true; }
  })();

  function toast(msg) {
    var t = el("div", "toast", msg); document.body.appendChild(t);
    setTimeout(function () { t.classList.add("on"); }, 30);
    setTimeout(function () { t.classList.remove("on"); setTimeout(function () { t.remove(); }, 600); }, 3600);
  }

  /* ---- the couple's link (?couple=<their key>) shows every word the guests wrote ---- */
  var CK = Q.get("couple");
  if (CK && D.messages && D.messages.script) (function () {
    var s = section("words");
    head(s, T.wordsKicker, T.wordsTitle);
    var wall = el("div", "wall"); s.appendChild(wall);
    var u = D.messages.script + (D.messages.script.indexOf("?") < 0 ? "?" : "&") + "key=" + encodeURIComponent(CK);
    fetch(u).then(function (r) { return r.json(); }).then(function (list) {
      if (!list.length) { wall.appendChild(el("p", "soft", T.wordsNone)); return; }
      list.slice().reverse().forEach(function (m, k) {
        var c = el("figure", "letter");
        add(c, el("p", null, m.text), m.duaa ? el("small", "l-duaa", m.duaa) : null, el("figcaption", null, m.name));
        c.style.setProperty("--r", ((k % 5) - 2) * .8 + "deg");
        wall.appendChild(c);
      });
    }).catch(function (e) { console.warn("[words]", e); wall.appendChild(el("p", "soft", T.wordsNone)); });
  })();

  /* ---- 8. blessing ---- */
  (function () {
    var s = section("end", "end");
    var mono = el("div", "mono rv"); mono.innerHTML = ROSETTE; add(mono, el("span", "foil", D.initials || ""));
    var rule = el("div", "rule rv"); rule.innerHTML = STAR;
    add(s, mono, el("h2", "h rv", phase === "after" ? T.done : T.seeYou), el("p", "blessing rv", D.closing), rule,
      el("p", "when rv", D.dateText), el("p", "soft rv", (D.timeText || "") + (D.venue ? " · " + D.venue.name : "")),
      btn("link rv", T.again, function () { location.href = location.pathname + (GUEST ? "?to=" + encodeURIComponent(GUEST) + (Q.get("n") ? "&n=" + Q.get("n") : "") : ""); }));
  })();

  /* ---------- bottom navigation ---------- */
  var nav = el("nav", "nav"), navItems = [];
  [["invite", "envelope"], [road ? "story" : "couple", "road", "story"], ["day", "calendar"], ["rsvp", "check"], ["gallery", "photo"]].forEach(function (n) {
    var i = indexOf(n[0]); if (i < 0) return;
    var b = btn("nav-i", null, function () { sfx.whoosh(); jump(i); });
    add(b, svg(ICONS[n[1]]), el("span", null, T.nav[n[2] || n[0]]));
    nav.appendChild(b); navItems.push({ b: b, i: i });
  });
  document.body.appendChild(nav);
  function indexOf(id) { for (var i = 0; i < secs.length; i++) if (secs[i].id === id) return i; return -1; }
  function jump(i) { var s = secs[i]; if (s) page.scrollTo({ top: Math.max(0, s.el.offsetTop - 12), behavior: reduce ? "auto" : "smooth" }); }

  /* ---------- scroll: reveal, road progress, active nav ---------- */
  var queued = false;
  function onScroll() {
    if (queued) return; queued = true;
    requestAnimationFrame(function () {
      queued = false;
      var h = page.clientHeight, cur = 0;
      secs.forEach(function (s, i) {
        var r = s.el.getBoundingClientRect();
        if (r.top < h * .45) cur = i;
        if (!s.seen && r.top < h * .78) {
          s.seen = true; s.el.classList.add("in");
          if (s.el._enter) s.el._enter();
        }
      });
      if (page.scrollTop + h >= page.scrollHeight - 4) cur = secs.length - 1;
      var active = null;
      navItems.forEach(function (n) { if (n.i <= cur) active = n; });
      navItems.forEach(function (n) { n.b.classList.toggle("on", n === active); });
      if (road) road.progress();
    });
  }
  page.addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  /* ---------- add to calendar (.ics) ---------- */
  function ics() {
    var st = new Date(start), en = new Date(end);
    function f(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    var t = (D.title || (D.bride + " & " + D.groom)).replace(/[,;]/g, " ");
    var loc = D.venue ? (D.venue.name + " - " + D.venue.address).replace(/[,;]/g, " ") : "";
    var body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Zikra//Wedding//EN", "BEGIN:VEVENT", "UID:" + Date.now() + "@zikra",
      "DTSTAMP:" + f(new Date()), "DTSTART:" + f(st), "DTEND:" + f(en), "SUMMARY:" + t, "LOCATION:" + loc, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    var a = el("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = "wedding.ics";
    document.body.appendChild(a); a.click(); a.remove();
    sfx.tap();
  }

  /* ---------- start. ?s=N (or ?s=story) skips the envelope and jumps to that part while editing ---------- */
  var q = Q.get("s");
  if (q != null && q !== "0") {
    var qi = isNaN(+q) ? indexOf(q) : +q - 1;
    addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); startSound(); startAmbience(); });
    opened = true; gate.remove(); page.classList.add("on", "instant"); nav.classList.add("on");
    requestAnimationFrame(function () { if (qi > 0) page.scrollTop = Math.max(0, secs[qi] ? secs[qi].el.offsetTop - 12 : 0); onScroll(); });
  }
})();
