import { Fragment, useEffect, useRef } from "react";
import config from "../config.js";
import { TPL } from "../i18n.js";
import { prefersReducedMotion, useLang } from "../lang.jsx";
import PhoneFrame from "./PhoneFrame.jsx";

/* The headline reveals word by word; `base` delays the second line. */
function Words({ text, base }) {
  const words = text.trim().split(/\s+/);
  return (
    <span className="sp">
      {words.map((w, k) => (
        <Fragment key={k}>
          <span className="w" style={{ "--i": base + k }}><span>{w}</span></span>
          {k < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}

export default function Hero() {
  const { lang, t, cur, tname } = useLang();
  const hero = useRef(null);

  // Mouse parallax (desktop with hover only, and not for reduced motion).
  useEffect(() => {
    const el = hero.current;
    if (prefersReducedMotion() || !matchMedia("(hover:hover)").matches) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const leave = () => { el.style.setProperty("--mx", 0); el.style.setProperty("--my", 0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);

  const chips = [`${t("from")}${config.prices.standard} ${cur}`, t("fact2"), t("fact3")];

  return (
    <section className="hero" ref={hero}>
      <div className="wrap hero-grid">
        <div className="hero-text">
          {/* key={lang}: re-run the word animation when the language changes */}
          <h1 key={lang}><Words text={t("h1a")} base={0} /> <Words text={t("h1b")} base={3} /></h1>
          <p className="lead">{t("hero_lead")}</p>
          <div className="cta">
            <a className="btn" href="#order">{t("cta_order")}</a>
            <a className="btn ghost" href="#templates">{t("cta_see")}</a>
          </div>
          <ul className="chips">{chips.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div className="hero-phone">
          <span className="float f1">{t("c1")}</span>
          <span className="float f2">{t("c2")}</span>
          <span className="float f3">{t("c3")}</span>
          <span className="float f4">{t("c4")}</span>
          <PhoneFrame src="templates/birthday/index.html?s=3" title="Birthday template preview" eager />
          <p className="try">{t("try")}</p>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[0, 1].map((copy) =>
            config.templates.map((tp) => (
              <span className="occ" key={`${copy}-${tp.id}`}><i>{TPL[tp.id].e}</i>{tname(tp.id)}</span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
