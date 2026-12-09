# Zikra (ذكرى): event websites service

The main site is a React app (Vite). The 13 customer **templates are plain HTML/JS folders**, each with its own code, look and sounds, and each edited through its `data.js`.

## Structure

```
index.html, vite.config.js, package.json        <- Vite entry and tooling
src/
  config.js        <- YOUR settings: WhatsApp number, InstaPay link, prices, template list
  i18n.js          <- all site text (Arabic + English) and the template names/descriptions
  catalog.js       <- the examples gallery: occasion → style → examples (which template and which ?look= / ?job= shows where).
                      Each style holds 2 or more designs that differ in idea, not only colour (birthday has no styles, just 2 designs)
  lang.jsx         <- language state (ar/en), saved in localStorage
  App.jsx          <- page layout, shared state (chosen template, payment dialog)
  components/      <- Header, IdeaRibbon (the "Zikra is an idea" bar), Hero, Templates (examples gallery), Sections, OrderForm, PayDialog, PhoneFrame
  styles.css       <- all styles (same as the old styles.css)
templates/
  13 template folders, each self-contained:
    index.html   <- page shell and fonts
    app.js       <- that occasion's moments and sound effects (do not edit per customer)
    style.css    <- that occasion's look
    data.js      <- the ONLY file you edit per customer
    look.js      <- the looks of that occasion (colours and fonts). Pick one with `look:` in data.js; preview another with `?look=`
  _core/ + build-templates.sh                   <- the old shared engine; no template uses it anymore
.github/workflows/deploy.yml                    <- builds and publishes the site to GitHub Pages
```

## 1. Set up the main site (once)

1. Edit `src/config.js`: your WhatsApp number (`201xxxxxxxxx`), InstaPay link, prices.
2. Run it locally: `npm install` then `npm run dev`.
3. Create a GitHub repo and upload this whole folder.
4. **Settings → Pages → Build and deployment → Source: GitHub Actions.** Every push to `main` builds and publishes the site (the workflow in `.github/workflows/deploy.yml`).
5. All paths are relative, so any repo name or custom domain works.

`npm run build` creates `dist/` (the site plus an untouched copy of `templates/`). You can also upload `dist/` anywhere that hosts static files.

## 2. For every paid order (3 days / 2 days workflow)

Unchanged, and no React or npm is needed for it.

1. The order arrives on your WhatsApp with a reference like `ZK3F9A`. Check the InstaPay payment, reply "Payment confirmed" (the clock starts).
2. Copy the closest template folder (e.g. `templates/birthday/`) to a new folder. It is fully self-contained.
3. Edit **only `data.js`**: names, texts, dates, WhatsApp number, photos. Every field has a comment next to it. Put the customer's photos in the same folder.
4. Create a **new GitHub repo** named like `sara-birthday-zk3f9a`, upload the folder contents (with `index.html` at the root), then **Settings → Pages → Deploy from branch → main / root**.
5. Send the customer `https://<username>.github.io/sara-birthday-zk3f9a/` (offer a QR code too).

Preview any moment while editing by opening `index.html?s=2` (jumps to the 3rd moment).

## 3. The templates

Each occasion has 3 to 5 short moments built around one signature interaction. Nobody can fail or get stuck.

| template    | moments                                                                                  |
| ----------- | ---------------------------------------------------------------------------------------- |
| wedding     | full-screen ornate envelope (addressed to the guest) that opens like a double door, then one scrolling page: mihrab card, the couple, the road of their milestones up to the wedding day, verse and duaa lighting 3 lanterns, the day + map, RSVP with a stamped guest card, live album from Google Drive. A quiet fountain ambience plays while it is open (`ambience`) `look: "emerald" | "blush" | "midnight" | "ivory"` changes colours, fonts and ornaments (preview with `?look=midnight`) |
| monsters    | cartoon wedding: a friendly monster (original design) holds the invitation in its mouth; tickle its belly 3 times and it opens. Same sections as the wedding (story, henna, RSVP + QR, words, Drive album) in a candy, thick-outline style. `look: "monster" | "dino" | "kitty"` picks the creature (preview with `?look=dino`) |
| career      | the job is the identity: `job: "programmer"` (terminal + git log), `"engineer"` (a blueprint that gets drawn, approved and entered) `"officer"` (a top-secret file) or `"doctor"` (a prescription the doctor signs and stamps). Preview the others with `?job=doctor` |
| engagement  | ring box, polaroid stack to swipe, "him or her?" game, party invite + RSVP               |
| sorry       | crumpled note to smooth out, letter line by line, one honest question, the sky clears    |
| justbecause | sticky note to peel, reasons jar, photo wall, coupon to tear off                         |
| birthday    | light switch, cake with age candles to blow out, wish balloons, gift to unwrap           |
| anniversary | live "together for" counter, heart constellation of memories, letter, sky lantern, gift  |
| mothersday  | bouquet growing a flower per thank-you, letter from the kids, tea cup with a gift        |
| ramadan     | (now with a match-the-pairs game) lantern that lights the street, iftar cannon at sunset, iftar invitation + RSVP          |
| eid         | (now with a remember-the-order game) Eid banner to pull down, kahk plate (a wish per bite), eidiya envelope + family lunch    |
| graduation  | cap toss, diploma that unrolls and gets stamped, yearbook page, door to the next chapter |
| thanaweya   | result slip to scratch (score counts up + stamp), future faculty badge, family sticky notes + reward |
| sebou       | knock the mortar 7 times for the name, footprints + birth card, sebou bag + invite (`gender: "boy"/"girl"`) |
| custom      | pop-up card, "open when" notes, photos, wishes + surprise. Notes and photos are optional; `palette` and `accent` set the colors |
| space       | cartoon wedding in space: a rocket counts down 3-2-1 and launches, astronaut couple, same wedding sections |
| sea         | cartoon wedding under the sea: tap a clam 3 times for the pearl, turtle groom and fish bride, same wedding sections |
| garden      | engagement: hold the watering can until your names bloom, memory buds, a he-loves-me petal game, invite + RSVP |
| katbkitab   | katb el-kitab: wax seal, the contract filled in, ijab and qabul, sign with your finger, verse + duaa, invite |
| palace      | engagement (mashrabiya): carved shutters open, fountain courtyard with flip tiles, a zellige puzzle that reveals the date |
| arcade      | birthday: insert a coin, a catch-the-gifts game, level map, high-score wishes, pixel candles |
| boarding    | graduation: tear the boarding pass, fly across the journey's stops, passport stamps, toss the caps, party + RSVP |
| stadium     | exam results: score a penalty, scoreboard counts up the total, player card per subject, lift the cup |
| fawazeer    | Ramadan with games: find the crescent with a telescope, lantern riddles, the musaharati drum, a wheel of good deeds, iftar invite |
| funfair     | Eid with games: a fair ticket, a swing to the star, eidiya balloons to pop, a shooting booth, the prize |
| cinema      | anniversary: tear a cinema ticket, curtains open on your scenes, popcorn notes, closing credits + days together |
| jar         | just because: shake the jar (tap or shake the phone) for a reason at a time, hold the heart until it fills |
| mend        | sorry: put a broken heart back, the cracks fill with gold, a letter, a question whose "not yet" runs away 3 times |
| scrapbook   | any occasion: undo the ribbon, taped photos with scratch-off words, decorate the last page with stickers |
| recipe      | Mother's Day: a recipe for the best mum, ingredients into the pot and stir, lift the cover for the message |

Common `data.js` fields:
- `lang` / `dir`: `"ar"`/`"rtl"` (default) or `"en"`/`"ltr"`; write the texts in that language.
- `sounds`: soft synthesized effects (paper, chimes, pops; never music). `false` turns them off. Guests also get a mute button.
- `audio`: optional `"track.mp3"` placed in the folder, played softly in a loop after the first tap. (Not in the wedding template: it has no music at all.)
- `whatsapp`: country code without `+`, e.g. `"201000000000"`. Leave it `""` to hide reply buttons.

## 4. Changing things

- **A template's design or moments:** edit its `app.js` / `style.css`. Changes affect only that occasion.
- **Site text or prices:** `src/i18n.js` and `src/config.js`.
- **Add a new template:** copy the closest template folder, adapt its `app.js`, `style.css` and `data.js`, then add it to `templates` in `src/config.js` and to the `TPL` object in `src/i18n.js` (emoji, category, Arabic and English name and description). The gallery tabs, the marquee and the order-form list pick it up automatically.

## 5. Wedding extras

**Personal links.** Add `?to=` and `?n=` to the link for each guest: `.../sara-omar/?to=عائلة%20الأستاذ%20أحمد&n=4`.
The name is written on the envelope and filled in the RSVP, and `n` caps the number of guests for that invitation.

**Live album from Google Drive.** Photos added to the groom's Drive folder appear on the page by themselves (it checks every `refreshSeconds`).

1. The groom shares the folder in Drive: *Share → General access → Anyone with the link → Viewer*, and sends you the folder link.
2. Once for your business: in Google Cloud Console create a project, enable **Google Drive API**, create an **API key**,
   and restrict it to *HTTP referrers* `https://<username>.github.io/*` and to the Drive API only. The same key works for every customer.
3. In `data.js`: `gallery: { folder: "<the folder link>", apiKey: "<your key>" }`.

**Words from the guests + album without Google Cloud.** The groom opens [script.google.com](https://script.google.com), creates a project,
pastes this, sets `FOLDER_ID` (the album folder) and `SECRET` (any word), then *Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone*.
Put the web app URL in `data.js` as `messages.script` (and as `gallery.script` for the album, instead of folder + apiKey).

```js
const FOLDER_ID = "the album folder id";
const SECRET = "change-me";            // the couple read the words at .../?couple=change-me
const FILE = "zikra-messages.json";    // created in the groom's Drive on the first message

function messagesFile_() {
  const it = DriveApp.getFilesByName(FILE);
  return it.hasNext() ? it.next() : DriveApp.createFile(FILE, "[]", "application/json");
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doPost(e) {                   // a guest sends a few words
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const m = JSON.parse(e.postData.contents), f = messagesFile_();
    const list = JSON.parse(f.getBlob().getDataAsString() || "[]");
    list.push({ name: String(m.name || "").slice(0, 60), text: String(m.text || "").slice(0, 600),
                duaa: String(m.duaa || "").slice(0, 200), time: new Date().toISOString() });
    f.setContent(JSON.stringify(list, null, 1));
    return json_({ ok: true });
  } finally { lock.releaseLock(); }
}

function doGet(e) {
  if (e.parameter.key !== undefined) {  // the couple's link: every message, only with the right key
    return json_(e.parameter.key === SECRET ? JSON.parse(messagesFile_().getBlob().getDataAsString() || "[]") : []);
  }
  const files = DriveApp.getFolderById(FOLDER_ID).getFiles(), out = [];   // the album
  while (files.hasNext()) {
    const f = files.next();
    if (f.getMimeType().indexOf("image/") === 0) out.push({ id: f.getId(), time: f.getDateCreated().toISOString() });
  }
  out.sort(function (a, b) { return a.time < b.time ? 1 : -1; });
  return json_(out);
}
```

The words stay private: guests can only add to the file, and only the couple's link (with the secret) reads it.
After the wedding, send the couple `https://<username>.github.io/sara-omar/?couple=change-me`.

**Entry pass.** Guests who confirm get a card with a QR code (their name, the number of guests, the date and a short code)
that any phone camera can read at the door. The QR is made on the page by `qrcode.js` (MIT, Kazuhiko Arase).

The folder still needs "Anyone with the link" so the photos can be shown.

## Notes

- Orders go out as a pre-filled WhatsApp message, so there is no backend to maintain.
- InstaPay has no automatic confirmation, so you confirm each payment by hand.
- GitHub Pages sites are public; use short, hard-to-guess repo names.
- Fonts load from Google Fonts, so the sites need internet to look their best.
