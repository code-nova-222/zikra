import { useEffect, useRef, useState } from "react";
import config from "../config.js";
import { CATALOG } from "../catalog.js";
import { TPL } from "../i18n.js";
import { prefersReducedMotion, useLang } from "../lang.jsx";
import PhoneFrame from "./PhoneFrame.jsx";

const smooth = () => (prefersReducedMotion() ? "auto" : "smooth");
const pathOf = (id) => config.templates.find((tp) => tp.id === id)?.path;

/* The examples of one style: the active one in the middle, the rest beside it.
   Swipe, use the arrows, or tap a side phone to bring it to the middle.
   The last card is always "your own idea". */
function Slider({ items, onPick, onIdea }) {
  const { lang, t, tname, tdesc } = useLang();
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const count = items.length + 1;

  // The active slide is the one whose centre is closest to the track's centre.
  useEffect(() => {
    const el = track.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best = 0, dist = Infinity;
      [...el.children].forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      setActive(best);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    el.addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { el.removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Scrolls the track only (never the page) so slide i sits in the middle.
  const go = (i) => {
    const el = track.current, c = el.children[Math.max(0, Math.min(count - 1, i))];
    if (!c) return;
    const delta = c.getBoundingClientRect().left + c.offsetWidth / 2 - (el.getBoundingClientRect().left + el.clientWidth / 2);
    el.scrollBy({ left: delta, behavior: smooth() });
  };

  // In RTL the "next" slide is to the left: the arrows swap places and point outward (next ‹ on the left, previous › on the right).
  const rtl = lang === "ar";
  return (
    <div className="slider">
      <div className="track-x" ref={track}>
        {items.map((it, i) => {
          const on = i === active;
          return (
            <div className={`slide${on ? " on" : ""}`} key={i} aria-hidden={!on}>
              <div className="phone-wrap">
                <PhoneFrame src={pathOf(it.tpl) + (it.q || "")} title={tname(it.tpl)} eager={on} />
                {!on && <button type="button" className="slide-cover" aria-label={tname(it.tpl)} tabIndex={-1} onClick={() => go(i)} />}
              </div>
              <div className="slide-info">
                {it.tag && <span className="badge">{it.tag[lang]}</span>}
                <h3>{TPL[it.tpl].e} {tname(it.tpl)}</h3>
                <p>{tdesc(it.tpl)}</p>
                <div className="acts">
                  <a className="open" href={pathOf(it.tpl) + (it.q || "")} target="_blank" rel="noopener" tabIndex={on ? 0 : -1}>{t("open_tpl")}</a>
                  <button className="btn pick" type="button" tabIndex={on ? 0 : -1} onClick={() => onPick(it.tpl)}>{t("like_this")}</button>
                </div>
              </div>
            </div>
          );
        })}
        <div className={`slide idea${active === items.length ? " on" : ""}`}>
          <div className="idea-card" onClick={() => active !== items.length && go(items.length)}>
            <span className="bulb" aria-hidden="true">💡</span>
            <h3>{t("idea_h")}</h3>
            <p>{t("idea_p")}</p>
            <button className="btn" type="button" onClick={onIdea}>{t("idea_btn")}</button>
          </div>
        </div>
      </div>
      <div className="slider-nav">
        <button type="button" className="arrow" aria-label={t("prev")} disabled={active === 0} onClick={() => go(active - 1)}>{rtl ? "›" : "‹"}</button>
        <div className="dots">
          {Array.from({ length: count }, (_, i) => (
            <button type="button" key={i} className={i === active ? "dot on" : "dot"} aria-label={`${i + 1}`} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" className="arrow" aria-label={t("next")} disabled={active === count - 1} onClick={() => go(active + 1)}>{rtl ? "‹" : "›"}</button>
      </div>
    </div>
  );
}

export default function Templates({ onPick, onIdea }) {
  const { lang, t } = useLang();
  const [occ, setOcc] = useState(null);
  const [style, setStyle] = useState(null);
  const stage = useRef(null);

  const o = CATALOG.find((c) => c.id === occ);
  const s = o?.styles.find((x) => x.id === style);

  const pickOcc = (c) => {
    setOcc(c.id);
    setStyle(c.styles.length === 1 ? c.styles[0].id : null); // one style only: no need to ask
  };

  // Bring the newly shown step into view if it opened below the fold.
  useEffect(() => {
    if (!occ) return;
    const el = stage.current;
    if (el && el.getBoundingClientRect().top > innerHeight * 0.75) el.scrollIntoView({ behavior: smooth(), block: "start" });
  }, [occ, style]);

  return (
    <section id="templates">
      <div className="wrap">
        <div className="head center">
          <span className="kicker">{t("tpl_k")}</span>
          <h2>{t("tpl_h")}</h2>
          <p className="lead">{t("tpl_p")}</p>
        </div>

        <div className="step">
          <p className="step-q">{t("st_occ")}</p>
          <div className="choices occ-row">
            {CATALOG.map((c) => (
              <button key={c.id} type="button" className={c.id === occ ? "choice on" : "choice"} aria-pressed={c.id === occ} onClick={() => pickOcc(c)}>
                <i>{c.e}</i>{c.name[lang]}
              </button>
            ))}
          </div>
        </div>

        <div ref={stage} className="stage">
          {!o && <p className="step-hint">{t("st_hint")}</p>}
          {o && o.styles.length > 1 && (
            <div className="step" key={o.id}>
              <p className="step-q">{t("st_style")}</p>
              <div className="choices">
                {o.styles.map((x) => (
                  <button key={x.id} type="button" className={x.id === style ? "choice sm on" : "choice sm"} aria-pressed={x.id === style} onClick={() => setStyle(x.id)}>
                    {x.name[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}
          {s && <Slider key={`${o.id}-${s.id}`} items={s.items} onPick={onPick} onIdea={onIdea} />}
        </div>
      </div>
    </section>
  );
}
