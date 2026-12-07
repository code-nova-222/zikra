import { useEffect, useRef, useState } from "react";
import { useLang } from "../lang.jsx";

const LINKS = [
  ["features", "nav_features"],
  ["templates", "nav_templates"],
  ["pricing", "nav_pricing"],
];

/* Which section is on screen right now: the last one (in page order) whose top has passed the header.
   Sections without a header link (how it works, faq) count too, so no link stays lit while they are on screen. */
function useCurrentSection() {
  const [current, setCurrent] = useState("");
  const lock = useRef({ on: false, timer: 0 });
  // after a click, keep the clicked link highlighted while the smooth scroll passes other sections
  const pick = (id) => { setCurrent(id); lock.current.on = true; clearTimeout(lock.current.timer); lock.current.timer = setTimeout(() => (lock.current.on = false), 1200); };
  useEffect(() => {
    const els = [...document.querySelectorAll("section[id]")];
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = 120; // just below the sticky header
      let found = "";
      for (const el of els) if (el.getBoundingClientRect().top <= line) found = el.id;
      // the last section can be too short to reach the line: count it once the page bottom is reached
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) found = els[els.length - 1].id;
      setCurrent(found);
    };
    const onScroll = () => {
      const l = lock.current;
      if (l.on) { clearTimeout(l.timer); l.timer = setTimeout(() => { l.on = false; update(); }, 150); return; }   // scroll still moving
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); clearTimeout(lock.current.timer); };
  }, []);
  return [current, pick];
}

export default function Header() {
  const { t, toggle } = useLang();
  const [current, setCurrent] = useCurrentSection();
  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href="#" onClick={() => setCurrent("")}><span className="mark">✦</span><span>{t("brand")}</span></a>
        <nav className="nav">
          {LINKS.map(([id, key]) => (
            <a key={id} href={`#${id}`} className={current === id ? "on" : undefined} aria-current={current === id ? "location" : undefined}
               onClick={() => setCurrent(id)}>{t(key)}</a>
          ))}
          <a className={current === "order" ? "pill on" : "pill"} href="#order" onClick={() => setCurrent("order")}>{t("nav_order")}</a>
          <button className="lang" type="button" aria-label="Switch language" onClick={toggle}>{t("langBtn")}</button>
        </nav>
      </div>
    </header>
  );
}
