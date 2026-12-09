/* Wedding invitation. Do not edit per customer: edit data.js instead.
   Flow: sealed envelope -> one scrolling invitation (card, couple, road, verse & duaa, the day, RSVP, live album, blessing). */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var Q = new URLSearchParams(location.search);
  var GUEST = (Q.get("to") || "").trim().slice(0, 60);
  var UI = {
    ar: { tapSeal: "دغدغ بطن الوحش ٣ مرات", wedding: "دعوة فرح", to: "إلى", forYou: "الدعوة دي مخصوص لـ", scroll: "مرّر لأسفل",
      nav: { invite: "الدعوة", story: "حكايتنا", day: "الموعد", rsvp: "الحضور", gallery: "الصور" },
      coupleKicker: "أبطال الحكاية", groomLabel: "العريس", brideLabel: "العروسة",
      storyKicker: "حكايتنا", storyTitle: "المشوار لحد الحفلة الكبيرة", finalTitle: "الحفلة الكبيرة", finalText: "وهنا مستنيينكم كلكم 💜", days: "بعدها بأيام",
      verseKicker: "وأجمل ما يُقال", duaaTitle: "ادعِ للعروسين وصحّي الوحوش", amen: "اللهم آمين 💜",
      theDay: "ميعاد الحفلة", d: "يوم", h: "ساعة", m: "دقيقة", s: "ثانية", today: "النهارده الحفلة 🎉", done: "اتجوزنا بحمد الله 💜",
      at: "في", map: "افتح الخريطة", calendar: "أضف للتقويم", dress: "الزي:",
      rsvpTitle: "جاي الحفلة؟", rsvpSub: "ردك هيوصلنا على واتساب بضغطة", name: "اسمك", guests: "عدد الأفراد",
      yes: "أكيد جاي!", no: "مش هقدر للأسف", ticket: "تذكرة دخول عالم الوحوش", persons: "أفراد", person: "فرد", waiting: "مستنيينك",
      sorry: "هنفتقدك، ودعوتك وصلت 💜", change: "تعديل الرد", thanks: "شكرًا لكل اللي شرّفونا ودعوا لنا 🤍",
      wordTitle: "اكتب كلمة للعروسين", wordSub: "هتتحفظ وتوصلهم بعد الفرح", wordPh: "كلمة من القلب…", wordName: "اسمك",
      wordSend: "ابعت كلمتك", wordDone: "كلمتك اتحفظت، وهتوصلهم بعد الفرح 💜", wordLocal: "كلمتك هتتبعت مع ردك 💜",
      wordsKicker: "كلام المعازيم", wordsTitle: "كلمات اتكتبت لكم", wordsNone: "لسه مفيش كلمات",
      qrHint: "صوّر التذكرة وورّي الكود على الباب", place: "المكان:",
      galleryKicker: "ألبوم الحفلة", galleryTitle: "صور الحفلة", live: "بيتحدّث لوحده أول ما تترفع صور جديدة",
      empty: "الصور هتظهر هنا أول ما تترفع على الألبوم، تابعونا يوم الفرح", upload: "شارك صورك", newPhotos: "صور جديدة وصلت 📸",
      seeYou: "نشوفك في الحفلة!", again: "افتح الدعوة من الأول", close: "إغلاق", prev: "السابقة", next: "التالية",
      soundOn: "تشغيل الأصوات", soundOff: "كتم الأصوات", tickle: "دغدغة", more: "كمان!" },
    en: { tapSeal: "Tickle the monster's belly 3 times", wedding: "Wedding party", to: "To", forYou: "A personal invitation for", scroll: "Scroll down",
      nav: { invite: "Invite", story: "Our story", day: "The day", rsvp: "RSVP", gallery: "Photos" },
      coupleKicker: "Our heroes", groomLabel: "The groom", brideLabel: "The bride",
      storyKicker: "Our story", storyTitle: "The road to the big party", finalTitle: "The big party", finalText: "And here we wait for all of you 💜", days: "Days later",
      verseKicker: "In His words", duaaTitle: "Pray for the couple and wake the monsters", amen: "Ameen 🤍",
      theDay: "The day", d: "Days", h: "Hours", m: "Min", s: "Sec", today: "Today is the day 🤍", done: "Alhamdulillah, we are married 🤍",
      at: "at", map: "Open in Maps", calendar: "Add to calendar", dress: "Attire:",
      rsvpTitle: "Will you join us?", rsvpSub: "Your reply and your prayer reach us on WhatsApp", name: "Your name", guests: "Guests",
      yes: "Count me in!", no: "Can't make it", ticket: "Ticket to the monster world", persons: "guests", person: "guest", waiting: "See you",
      sorry: "We'll miss you. Your prayer reached us 🤍", change: "Change my reply", thanks: "Thank you to everyone who joined us and prayed for us 🤍",
      wordTitle: "Write a few words to the couple", wordSub: "Kept safe and shown to them after the wedding", wordPh: "From the heart…", wordName: "Your name",
      wordSend: "Send", wordDone: "Your words are saved for the couple 🤍", wordLocal: "Your words will go with your RSVP 🤍",
      wordsKicker: "From the guests", wordsTitle: "Words written for you", wordsNone: "No words yet",
      qrHint: "Keep this card and show the code at the door", place: "Where:",
      galleryKicker: "The album", galleryTitle: "Wedding photos", live: "Updates by itself as new photos are added",
      empty: "Photos appear here as soon as they are added to the album. Check back on the day", upload: "Share your photos", newPhotos: "New photos just arrived 🤍",
      seeYou: "See you at the party!", again: "Open the invitation again", close: "Close", prev: "Previous", next: "Next",
      soundOn: "Sound on", soundOff: "Mute", tickle: "Tickle", more: "Again!" }
  };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  /* ---- the look: the same cartoon wedding with a different creature. data.js look, or ?look= to preview ---- */
  var LOOKS = {
    monster: { theme: "#7B4DE0", body: "#7B4DE0", lamps: ["#22C3A6", "#FF8CC0", "#B8E04A"], toss: ["#7B4DE0", "#FF5FA2", "#FFD84D", "#22C3A6", "#B8E04A"] },
    dino: { theme: "#3DBE6E", body: "#3DBE6E", lamps: ["#3DBE6E", "#FFB347", "#22C3A6"], toss: ["#3DBE6E", "#FF7A45", "#FFB347", "#22C3A6", "#C8F0B0"] },
    kitty: { theme: "#FF9F43", body: "#FF9F43", lamps: ["#FF9F43", "#FFD6A5", "#FF8CC0"], toss: ["#FF9F43", "#FF6F91", "#FFD84D", "#FFF1DE", "#F08A24"] }
  };
  var LOOK = Q.get("look") || D.look;
  if (!LOOKS[LOOK]) LOOK = "monster";
  root.setAttribute("data-look", LOOK);
  var WHO = { dino: { ar: "الديناصور", en: "dino" }, kitty: { ar: "القطة", en: "kitty" } }[LOOK];
  if (WHO && !(D.ui && D.ui.tapSeal)) T.tapSeal = L === "ar" ? "دغدغ بطن " + WHO.ar + " ٣ مرات" : "Tickle the " + WHO.en + "'s tummy 3 times";
  var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = LOOKS[LOOK].theme;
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
  /* sleepy little monsters that wake up when a duaa is chosen (they replace the lanterns) */
  function sleepy(c) {
    return '<svg viewBox="0 0 60 70"><path d="M8 66c-6-20-4-46 22-50 26 4 28 30 22 50z" fill="' + c + '" stroke="#2A1950" stroke-width="2.5"/>' +
      '<path d="M18 18l-4-12 10 8M42 18l4-12-10 8" fill="' + c + '" stroke="#2A1950" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<g class="shut"><path d="M18 38q5 4 10 0M32 38q5 4 10 0" fill="none" stroke="#2A1950" stroke-width="2.5" stroke-linecap="round"/></g>' +
      '<g class="open"><circle cx="23" cy="37" r="6.5" fill="#fff" stroke="#2A1950" stroke-width="2"/><circle cx="37" cy="37" r="6.5" fill="#fff" stroke="#2A1950" stroke-width="2"/>' +
      '<circle cx="24" cy="38" r="3" fill="#2A1950"/><circle cx="38" cy="38" r="3" fill="#2A1950"/></g>' +
      '<path class="mouth" d="M24 50q6 6 12 0" fill="none" stroke="#2A1950" stroke-width="2.5" stroke-linecap="round"/>' +
      '<text class="zz" x="46" y="14" font-size="11" font-weight="800" fill="#7B4DE0">z</text></svg>';
  }
  var GROOM = '<svg viewBox="0 0 120 140"><path d="M60 8l8 22H52z" fill="#FFD84D" stroke="#2A1950" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M14 136C6 96 10 34 60 28c50 6 54 68 46 108z" fill="#22C3A6" stroke="#2A1950" stroke-width="3.5"/>' +
    '<circle cx="34" cy="96" r="5" fill="#1AA58C"/><circle cx="88" cy="104" r="7" fill="#1AA58C"/><circle cx="80" cy="60" r="4" fill="#1AA58C"/>' +
    '<circle class="eye" cx="60" cy="64" r="20" fill="#fff" stroke="#2A1950" stroke-width="3"/><circle cx="62" cy="66" r="9" fill="#2A1950"/><circle cx="65" cy="62" r="3" fill="#fff"/>' +
    '<path d="M42 96q18 14 36 0" fill="#fff" stroke="#2A1950" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M48 118l12 6 12-6-12-6z" fill="#FF5FA2" stroke="#2A1950" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="118" r="3" fill="#2A1950"/></svg>';
  var BRIDE = '<svg viewBox="0 0 120 140"><path d="M30 34l-8-20 18 10M90 34l8-20-18 10" fill="#FF8CC0" stroke="#2A1950" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M28 24c10-14 54-14 64 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"/>' +
    '<circle cx="42" cy="22" r="6" fill="#FFD84D" stroke="#2A1950" stroke-width="2"/><circle cx="60" cy="17" r="6" fill="#B8E04A" stroke="#2A1950" stroke-width="2"/><circle cx="78" cy="22" r="6" fill="#FFD84D" stroke="#2A1950" stroke-width="2"/>' +
    '<ellipse cx="60" cy="86" rx="50" ry="50" fill="#FF8CC0" stroke="#2A1950" stroke-width="3.5"/>' +
    '<circle cx="40" cy="78" r="12" fill="#fff" stroke="#2A1950" stroke-width="3"/><circle cx="80" cy="78" r="12" fill="#fff" stroke="#2A1950" stroke-width="3"/>' +
    '<circle cx="41" cy="80" r="5.5" fill="#2A1950"/><circle cx="81" cy="80" r="5.5" fill="#2A1950"/><circle cx="43" cy="77" r="2" fill="#fff"/><circle cx="83" cy="77" r="2" fill="#fff"/>' +
    '<path d="M30 66l-4-5M36 64l-2-6M84 64l2-6M90 66l4-5" stroke="#2A1950" stroke-width="2.5" stroke-linecap="round"/>' +
    '<ellipse cx="28" cy="96" rx="7" ry="4" fill="#FF5FA2" opacity=".6"/><ellipse cx="92" cy="96" rx="7" ry="4" fill="#FF5FA2" opacity=".6"/>' +
    '<path d="M48 102q12 12 24 0" fill="#7B1F4A" stroke="#2A1950" stroke-width="3" stroke-linejoin="round"/></svg>';
  var MINI = '<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="16" fill="' + LOOKS[LOOK].body + '" stroke="#2A1950" stroke-width="2.5"/><path d="M9 12L6 3l9 6M31 12l3-9-9 6" fill="' + LOOKS[LOOK].body + '" stroke="#2A1950" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<circle cx="15" cy="20" r="4.5" fill="#fff"/><circle cx="25" cy="20" r="4.5" fill="#fff"/><circle cx="16" cy="21" r="2" fill="#2A1950"/><circle cx="26" cy="21" r="2" fill="#2A1950"/><path d="M15 28q5 4 10 0" fill="none" stroke="#2A1950" stroke-width="2" stroke-linecap="round"/></svg>';
  var BUBBLE = '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 8a4 4 0 0 1 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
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
    boing: function () {          // a rubbery squish: one fast pitch bend, not a note
      var t = at(); if (t < 0) return; var c = S.ctx, o = c.createOscillator(), g = c.createGain(), f0 = 150 + Math.random() * 40;
      o.type = "triangle"; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 2.6, t + .09); o.frequency.exponentialRampToValueAtTime(f0 * .8, t + .32);
      env(g, t, .2, .01, .32); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + .4); hiss(t, 500, .8, .05, .01, .12);
    },
    pop: function (d) { var t = at(d); if (t < 0) return; thump(t, 900, 180, .18, .07); hiss(t, 2600, 1.4, .12, .001, .04); },
    gulp: function () {           // the big mouth opening
      var t = at(); if (t < 0) return; var c = S.ctx, o = c.createOscillator(), g = c.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(70, t + .5);
      env(g, t, .28, .02, .55); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + .65);
      hiss(t + .1, 260, .5, .1, .4, 1, 900);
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

  /* ---------- background ambience for as long as the invitation is open: a pot of bubbles (no music) ----------
     data.js ambience: "bubbles" (built in, default) | "file.mp3" (a recorded ambience in this folder, e.g. water or birds) | "" (none) */
  var amb = null;
  function startAmbience() {
    if (D.ambience === "" || amb) return;
    var c = ac(); if (!c) return;
    var g = c.createGain(); g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(1, c.currentTime + 6); g.connect(S.master);
    amb = { g: g };
    if (D.ambience && D.ambience !== "bubbles") {
      var a = new Audio(D.ambience); a.loop = true; amb.el = a;
      var v = c.createGain(); v.gain.value = .6; c.createMediaElementSource(a).connect(v); v.connect(g);
      var pr = a.play(); if (pr && pr.catch) pr.catch(function () {});
      return;
    }
    // the water bed: filtered noise that breathes slowly
    var s = c.createBufferSource(); s.buffer = noise(); s.loop = true;
    var hp = c.createBiquadFilter(), lp = c.createBiquadFilter(), bed = c.createGain();
    hp.type = "highpass"; hp.frequency.value = 120; lp.type = "lowpass"; lp.frequency.value = 700; bed.gain.value = .012;
    s.connect(hp); hp.connect(lp); lp.connect(bed); bed.connect(g); s.start();
    [[.09, .006], [.23, .004]].forEach(function (p) { var o = c.createOscillator(), d = c.createGain(); o.frequency.value = p[0]; d.gain.value = p[1]; o.connect(d); d.connect(bed.gain); o.start(); });
    // droplets falling into the basin, at random
    (function drop() {
      var t = c.currentTime + .05, n = 1 + Math.floor(Math.random() * 3);
      for (var i = 0; i < n; i++) {
        var tt = t + Math.random() * .2, f = 180 + Math.random() * 380, o = c.createOscillator(), e = c.createGain();
        o.frequency.setValueAtTime(f, tt); o.frequency.exponentialRampToValueAtTime(f * 2.4, tt + .07);
        e.gain.setValueAtTime(.0001, tt); e.gain.exponentialRampToValueAtTime(.004 + Math.random() * .008, tt + .004); e.gain.exponentialRampToValueAtTime(.0001, tt + .11);
        o.connect(e); e.connect(g); o.start(tt); o.stop(tt + .13);
      }
      amb.timer = setTimeout(drop, 380 + Math.random() * 900);
    })();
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
      var m = svg(BUBBLE, "mote"), sz = 8 + Math.random() * 10;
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
    var cols = LOOKS[LOOK].toss;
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

  /* ================= the opening: a big friendly monster fills the screen, holding the invitation in its mouth.
     Tickle its belly 3 times: it giggles (squish), then opens its mouth like a door and the invitation comes out. ================= */
  var gate = el("div", "gate"), jtop = el("div", "jaw top"), bot = el("div", "jaw bot");
  var eyes = svg('<svg viewBox="0 0 300 150"><g class="eyeL"><circle cx="80" cy="75" r="62" fill="#fff" stroke="#2A1950" stroke-width="6"/><g class="pupil"><circle cx="86" cy="82" r="28" fill="#2A1950"/><circle cx="96" cy="70" r="9" fill="#fff"/></g><path class="lid" d="M18 75a62 62 0 0 1 124 0z" fill="#7B4DE0" stroke="#2A1950" stroke-width="6"/></g>' +
    '<g class="eyeR"><circle cx="220" cy="75" r="62" fill="#fff" stroke="#2A1950" stroke-width="6"/><g class="pupil"><circle cx="214" cy="82" r="28" fill="#2A1950"/><circle cx="224" cy="70" r="9" fill="#fff"/></g><path class="lid" d="M158 75a62 62 0 0 1 124 0z" fill="#7B4DE0" stroke="#2A1950" stroke-width="6"/></g>' +
    '<path class="happy" d="M30 80q50-50 100 0M170 80q50-50 100 0" fill="none" stroke="#2A1950" stroke-width="10" stroke-linecap="round"/></svg>', "eyes");
  var horns = svg('<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMin meet"><path d="M70 120C40 70 50 25 90 5c-10 40 0 70 40 105z" fill="#FFD84D" stroke="#2A1950" stroke-width="6" stroke-linejoin="round"/>' +
    '<path d="M330 120c30-50 20-95-20-115 10 40 0 70-40 105z" fill="#FFD84D" stroke="#2A1950" stroke-width="6" stroke-linejoin="round"/></svg>', "horns");
  if (LOOK === "dino") horns.innerHTML = '<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMin meet">' +   // a row of back spikes
    [[40, 100, 70], [110, 90, 30], [200, 80, 10], [290, 90, 30], [360, 100, 70]].map(function (p) { return '<path d="M' + (p[0] - 34) + ' 120L' + p[0] + ' ' + p[2] + 'L' + (p[0] + 34) + ' 120z" fill="#FFB347" stroke="#2A1950" stroke-width="6" stroke-linejoin="round"/>'; }).join("") + '</svg>';
  if (LOOK === "kitty") {
    horns.innerHTML = '<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMin meet">' +   // two cat ears
      '<path d="M30 120L70 6l80 100z" fill="#FF9F43" stroke="#2A1950" stroke-width="6" stroke-linejoin="round"/><path d="M60 104l14-62 40 52z" fill="#FFB3C7"/>' +
      '<path d="M370 120L330 6l-80 100z" fill="#FF9F43" stroke="#2A1950" stroke-width="6" stroke-linejoin="round"/><path d="M340 104l-14-62-40 52z" fill="#FFB3C7"/></svg>';
    var wh = svg('<svg viewBox="0 0 440 90"><g stroke="#2A1950" stroke-width="4" stroke-linecap="round" fill="none"><path d="M40 20q50 6 90 22M30 50h100M40 80q50-6 90-22M400 20q-50 6-90 22M410 50H310M400 80q-50-6-90-22"/></g>' +
      '<path d="M206 26h28l-14 16z" fill="#FF6F91" stroke="#2A1950" stroke-width="4" stroke-linejoin="round"/></svg>', "whiskers");
  }
  var upTeeth = el("div", "teeth up"), dnTeeth = el("div", "teeth dn");
  var letter = el("div", "mouth-letter"); add(letter, el("span", null, "💌"));
  var spots = el("div", "spots");
  add(jtop, spots, horns, eyes, el("p", "m-kicker", T.wedding), upTeeth);
  var belly = btn("belly", null, tickle); belly.setAttribute("aria-label", T.tapSeal);
  var sign = el("div", "sign");
  var names = el("h1", "m-names"); add(names, document.createTextNode(D.bride), el("span", "amp", "&"), document.createTextNode(D.groom));
  add(sign, names, el("p", "m-date", D.dateText));
  var dots = el("div", "tickles"); [0, 1, 2].forEach(function () { dots.appendChild(el("i")); });
  var hint = el("p", "m-hint", T.tapSeal);
  add(belly, sign);
  add(bot, dnTeeth, letter, belly, dots, hint);
  if (wh) bot.appendChild(wh);
  if (GUEST) { var to = el("p", "m-to"); add(to, el("small", null, T.to), document.createTextNode(GUEST)); sign.appendChild(to); }
  add(gate, jtop, bot);
  app.appendChild(gate);
  // the pupils follow the finger
  gate.addEventListener("pointermove", function (e) {
    var dx = (e.clientX / innerWidth - .5) * 22, dy = (e.clientY / innerHeight - .4) * 18;
    eyes.querySelectorAll(".pupil").forEach(function (p) { p.style.transform = "translate(" + dx + "px," + dy + "px)"; });
  });
  var opened = false, tickles = 0;
  function tickle() {
    if (opened) return;
    startSound(); sfx.boing();
    tickles++;
    dots.children[tickles - 1].classList.add("on");
    gate.classList.remove("giggle"); void gate.offsetWidth; gate.classList.add("giggle");
    hint.textContent = tickles < 3 ? T.more : "";
    if (tickles >= 3) openMouth();
  }
  function openMouth() {
    opened = true;
    var k = reduce ? .2 : 1;
    setTimeout(function () { gate.classList.add("open"); sfx.gulp(); sfx.sparkle(.5); }, 450 * k);
    setTimeout(function () { showPage(); startAmbience(); }, 900 * k);
    setTimeout(function () { gate.classList.add("done"); }, 2600 * k);
    setTimeout(function () { gate.remove(); }, 3800 * k);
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
    add(inner, el("p", "bism", D.bismillah), D.hosts ? el("p", "hosts", D.hosts) : null, el("p", "lead", D.invite), names, rule,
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
      else { pic.classList.add("mono-pic"); pic.innerHTML = who === "groom" ? GROOM : BRIDE; }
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
    var walker = svg(MINI, "walker");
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
      add(note, el("time", null, it.dateText || (it.date ? fmtDate(day(it.date)) : "")), el("h3", null, it.title), it.text ? el("p", null, it.text) : null);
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
    var lamps = [0, 1, 2].map(function (k) { var l = svg(sleepy(LOOKS[LOOK].lamps[k]), "lantern"); l.style.marginTop = [0, -18, 6][k] + "px"; lan.appendChild(l); return l; });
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
          sfx.pop(k * .42);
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
