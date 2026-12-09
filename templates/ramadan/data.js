// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Ramadan: light the fanous -> fire the iftar cannon at maghrib -> the iftar invitation.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  look: "night",                 // night | teal | plum | royal  (colours and fonts; ?look= previews another)
  lang: "ar", dir: "rtl",
  title: "رمضان كريم 🌙",
  sounds: true,                    // soft effects: lantern chime, the iftar cannon (no music). false = silent
  audio: "",                       // optional: "track.mp3" in this folder (e.g. a recorded ibtihal)

  to: "أحمد",
  greeting: "رمضان كريم",
  wish: "أعاده الله علينا وعليك بالخير واليُمن والبركات",

  cannonLine: "الشمس قرّبت تغيب.. اضرب مدفع الإفطار",
  iftarTitle: "مدفع الإفطار.. اضرب!",
  table: ["🌴 تمر", "🥛 لبن", "🍲 شوربة", "🥟 سمبوسك", "🍮 كنافة"],
  duaa: "ذهب الظمأ، وابتلّت العروق، وثبت الأجر إن شاء الله",

  invite: {
    title: "إنت معزوم على الفطار",
    dateText: "أول جمعة في رمضان",
    date: "2027-02-12T17:45:00",   // for the countdown (maghrib time)
    place: "عندنا في البيت، المعادي",
    map: "https://maps.google.com/?q=Maadi+Cairo"
  },
  rsvp: {
    whatsapp: "201000000000",      // country code without +. Leave "" to hide the reply button.
    message: "جاي الفطار إن شاء الله 🌙 - {name}"
  },
  from: "عيلة حسن"
};
