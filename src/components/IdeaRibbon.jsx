import { useEffect, useState } from "react";
import { useLang } from "../lang.jsx";

const LINES = ["rb1", "rb2", "rb3"];

/* The message that stays in front of the visitor the whole time:
   Zikra is an idea made for you, the templates are only examples.
   It sits under the header, stays put while scrolling and never covers the page. */
export default function IdeaRibbon() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => { if (!document.hidden) setI((n) => (n + 1) % LINES.length); }, 5000);
    return () => clearInterval(id);
  }, []);
  return (
    <aside className="ribbon" aria-label={t("rb1")}>
      <div className="wrap">
        <span className="rb-spark" aria-hidden="true">✦</span>
        <p className="rb-line" aria-live="off">
          {LINES.map((k, n) => <span key={k} className={n === i ? "on" : undefined} aria-hidden={n !== i}>{t(k)}</span>)}
        </p>
        <a className="rb-cta" href="#order">{t("rb_cta")}</a>
      </div>
    </aside>
  );
}
