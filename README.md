# Zikra (ذكرى): event websites service

The main site is a React app (Vite). The 13 customer **templates are plain HTML/JS folders**, each with its own code, look and sounds, and each edited through its `data.js`.

## Structure

```
index.html, vite.config.js, package.json        <- Vite entry and tooling
src/
  config.js        <- YOUR settings: WhatsApp number, InstaPay link, prices, template list
  i18n.js          <- all site text (Arabic + English) and the template names/descriptions
  lang.jsx         <- language state (ar/en), saved in localStorage
  App.jsx          <- page layout, shared state (chosen template, payment dialog)
  components/      <- Header, Hero, Templates (gallery), Sections, OrderForm, PayDialog, PhoneFrame
  styles.css       <- all styles (same as the old styles.css)
templates/
  13 template folders, each self-contained:
    index.html   <- page shell and fonts
    app.js       <- that occasion's moments and sound effects (do not edit per customer)
    style.css    <- that occasion's look
    data.js      <- the ONLY file you edit per customer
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

## 2. For every paid order (48h / 24h workflow)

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
| wedding     | wax-sealed envelope, mihrab card, verse and duaa lighting 3 lanterns, the day + RSVP, blessing + calendar |
| engagement  | ring box, polaroid stack to swipe, "him or her?" game, party invite + RSVP               |
| sorry       | crumpled note to smooth out, letter line by line, one honest question, the sky clears    |
| justbecause | sticky note to peel, reasons jar, photo wall, coupon to tear off                         |
| birthday    | light switch, cake with age candles to blow out, wish balloons, gift to unwrap           |
| anniversary | live "together for" counter, heart constellation of memories, letter, sky lantern, gift  |
| mothersday  | bouquet growing a flower per thank-you, letter from the kids, tea cup with a gift        |
| ramadan     | lantern that lights the street, iftar cannon at sunset, iftar invitation + RSVP          |
| eid         | Eid banner to pull down, kahk plate (a wish per bite), eidiya envelope + family lunch    |
| graduation  | cap toss, diploma that unrolls and gets stamped, yearbook page, door to the next chapter |
| thanaweya   | result slip to scratch (score counts up + stamp), future faculty badge, family sticky notes + reward |
| sebou       | knock the mortar 7 times for the name, footprints + birth card, sebou bag + invite (`gender: "boy"/"girl"`) |
| custom      | pop-up card, "open when" notes, photos, wishes + surprise. Notes and photos are optional; `palette` and `accent` set the colors |

Common `data.js` fields:
- `lang` / `dir`: `"ar"`/`"rtl"` (default) or `"en"`/`"ltr"`; write the texts in that language.
- `sounds`: soft synthesized effects (paper, chimes, pops; never music). `false` turns them off. Guests also get a mute button.
- `audio`: optional `"track.mp3"` placed in the folder, played softly in a loop after the first tap.
- `whatsapp`: country code without `+`, e.g. `"201000000000"`. Leave it `""` to hide reply buttons.

## 4. Changing things

- **A template's design or moments:** edit its `app.js` / `style.css`. Changes affect only that occasion.
- **Site text or prices:** `src/i18n.js` and `src/config.js`.
- **Add a new template:** copy the closest template folder, adapt its `app.js`, `style.css` and `data.js`, then add it to `templates` in `src/config.js` and to the `TPL` object in `src/i18n.js` (emoji, category, Arabic and English name and description). The gallery tabs, the marquee and the order-form list pick it up automatically.

## Notes

- Orders go out as a pre-filled WhatsApp message, so there is no backend to maintain.
- InstaPay has no automatic confirmation, so you confirm each payment by hand.
- GitHub Pages sites are public; use short, hard-to-guess repo names.
- Fonts load from Google Fonts, so the sites need internet to look their best.
