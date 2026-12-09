// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Eid: "The fun fair". Print your fair ticket -> push the swing until it touches the star -> pop the balloons, every one
// has eidiya inside -> the shooting booth: hit the target 3 times for a prize -> the prize booth with your eidiya and a greeting.
// Personal link: add ?to=اسم to write the name on the ticket. English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  lang: "ar", dir: "rtl",
  title: "ملاهي العيد 🎡",
  sounds: true,                    // effects: the ticket printer, whoosh, pops, coins (no music). false = silent

  fairName: "ملاهي العيد",
  to: "أحلى ولاد عم",               // on the ticket when the link has no ?to=
  kid: "🧒",                        // who sits on the swing (an emoji)
  balloons: 8,                     // how many balloons to pop
  amounts: [5, 10, 20, 50],        // the eidiya inside the balloons, in pounds
  prize: "🧸",                     // the prize at the shooting booth

  greeting: "كل سنة وانتو طيبين، وعيد سعيد عليكم كلكم",
  from: "خالو أحمد 🎈",
  reply: { whatsapp: "201000000000", message: "شكرًا يا خالو على العيدية 🎡💵" }   // leave whatsapp "" to hide
};
