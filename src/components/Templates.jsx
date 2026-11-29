import { useEffect, useState } from "react";
import config from "../config.js";
import { CATNAME, CATS, TPL } from "../i18n.js";
import { prefersReducedMotion, useLang } from "../lang.jsx";
import PhoneFrame from "./PhoneFrame.jsx";

export default function Templates({ onPick }) {
  const { lang, t, tname, tdesc } = useLang();
  const [cat, setCat] = useState("all");
  const [hl, setHl] = useState(null); // { id, n } the card picked by "Surprise me"

  const visible = config.templates.filter((tp) => cat === "all" || TPL[tp.id].cat === cat);

  const surprise = () => {
    const pick = visible[Math.floor(Math.random() * visible.length)];
    if (pick) setHl((h) => ({ id: pick.id, n: (h?.n || 0) + 1 }));
  };

  // Scroll to the picked card once it is highlighted.
  useEffect(() => {
    if (!hl) return;
    document.getElementById(`tpl-${hl.id}`)?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "center",
    });
  }, [hl]);

  return (
    <section id="templates">
      <div className="wrap">
        <div className="head">
          <h2>{t("tpl_h")}</h2>
          <p className="lead">{t("tpl_p")}</p>
        </div>
        <div className="tabs" role="tablist">
          {["all", ...CATS].map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={k === cat}
              className={`tab${k === cat ? " on" : ""}`}
              onClick={() => { setCat(k); setHl(null); }}
            >
              {CATNAME[lang][k]}
            </button>
          ))}
          <button type="button" className="tab surprise" onClick={surprise}>{t("tab_surprise")}</button>
        </div>
        <div className="gallery">
          {visible.map((tp) => {
            const on = hl?.id === tp.id;
            return (
              <div className={`tpl${on ? " hl" : ""}`} id={`tpl-${tp.id}`} key={tp.id}>
                <PhoneFrame src={tp.path} title={tname(tp.id)} eager={on} />
                <h3>{TPL[tp.id].e} {tname(tp.id)}</h3>
                <p>{tdesc(tp.id)}</p>
                <div className="acts">
                  <a className="open" href={tp.path} target="_blank" rel="noopener">{t("open_tpl")}</a>
                  <button className="btn pick" type="button" onClick={() => onPick(tp.id)}>{t("use_tpl")}</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
