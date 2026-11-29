# Zikra (ذكرى): event websites service

The main site is a React app (Vite). The 13 customer **templates are unchanged**: plain HTML/JS folders, self-contained, edited through `data.js` exactly as before.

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
build-templates.sh                              <- copies the shared engine into every template (unchanged)
templates/
  _core/   core.js, core.css, index.html        <- the game engine (edit only to improve ALL templates)
  13 template folders, each with data.js + theme.css (+ copied engine files)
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
3. Edit **only `data.js`**: names, questions, answers, secret code, words to unscramble, messages, photos (`{src:"photo1.jpg", cap:"..."}`), the gift reveal. Put the customer's photos in the same folder.
4. Optionally change the 3 colors in `theme.css` to match the customer's taste.
5. Create a **new GitHub repo** named like `sara-birthday-zk3f9a`, upload the folder contents (with `index.html` at the root), then **Settings → Pages → Deploy from branch → main / root**.
6. Send the customer `https://<username>.github.io/sara-birthday-zk3f9a/` (offer a QR code too).

Preview any step while editing by opening `index.html?s=4` (jumps to the 5th stage).

## 3. Stage types you can mix in `data.js`

| type      | what it does                                                                                                               |
| --------- | -------------------------------------------------------------------------------------------------------------------------- |
| intro     | opening screen: emoji, title, text                                                                                         |
| quiz      | multiple choice. No `correct` = every answer is accepted (personality question); with `correct: 1` only that option passes |
| tap       | tap an emoji N times                                                                                                       |
| memory    | card-matching game, you give 6 emojis                                                                                      |
| code      | secret code with an optional hint (accepts Arabic digits too, `answer` can be a list)                                      |
| words     | tap words into the right order                                                                                             |
| scratch   | scratch card that reveals a message                                                                                        |
| choice    | yes/no where "no" runs away (set `dodges`)                                                                                 |
| photos    | swipeable photo strip with captions                                                                                        |
| timeline  | story moments revealed one by one                                                                                          |
| letter    | message that types itself out                                                                                              |
| countdown | live countdown to a date                                                                                                   |
| rsvp      | guest name and count, sent to your customer's WhatsApp                                                                     |
| wishes    | cards with messages from people                                                                                            |
| envelopes | "open when..." sealed envelopes, all must be opened                                                                        |
| candle    | blow out the candle                                                                                                        |
| gift      | last stage: tap to unwrap, confetti, reveal, play again                                                                    |

Stages play in the order you list them. English version: set `lang:"en"` and `dir:"ltr"` in `data.js` and write the texts in English.

## 3b. The custom event template

`templates/custom/` is for anything not in the list (surgery, promotion, a trip, a new home). The sample is a "get well soon" site. Copy it, change `data.js` and the colors in `theme.css`. In the order form, picking "Custom event" shows a field where the customer names the event.

## 4. Changing things

- **Engine:** edit `templates/_core/*`, then run `bash build-templates.sh` to copy it into every template.
- **Site text or prices:** `src/i18n.js` and `src/config.js`.
- **Add a new template:** copy a template folder, change `data.js` and `theme.css`, then add it to `templates` in `src/config.js` and to the `TPL` object in `src/i18n.js` (emoji, category, Arabic and English name and description). The gallery tabs, the marquee and the order-form list pick it up automatically.

## Notes

- Orders go out as a pre-filled WhatsApp message, so there is no backend to maintain.
- InstaPay has no automatic confirmation, so you confirm each payment by hand.
- GitHub Pages sites are public; use short, hard-to-guess repo names.
- Fonts (Aref Ruqaa, Readex Pro) load from Google Fonts, so the sites need internet to look their best.
