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
  const [open, setOpen] = useState(false);   // the mobile menu
  const bar = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (e.type === "keydown" ? e.key === "Escape" : !bar.current.contains(e.target)) setOpen(false); };
    addEventListener("keydown", close); addEventListener("pointerdown", close);
    return () => { removeEventListener("keydown", close); removeEventListener("pointerdown", close); };
  }, [open]);
  const go = (id) => { setCurrent(id); setOpen(false); };
  return (
    <header className="top" ref={bar}>
      <div className="wrap">
        <a className="logo" href="#" onClick={() => setCurrent("")}><span className="mark">✦</span><span>{t("brand")}</span></a>
        <nav className="nav">
          {LINKS.map(([id, key]) => (
            <a key={id} href={`#${id}`} className={current === id ? "on" : undefined} aria-current={current === id ? "location" : undefined}
               onClick={() => setCurrent(id)}>{t(key)}</a>
          ))}
          <a className={current === "order" ? "pill on" : "pill"} href="#order" onClick={() => setCurrent("order")}>{t("nav_order")}</a>
          <button className="lang" type="button" aria-label="Switch language" onClick={toggle}>{t("langBtn")}</button>
          <button className={open ? "burger x" : "burger"} type="button" aria-label="Menu" aria-expanded={open} aria-controls="mnav"
                  onClick={() => setOpen(!open)}><i /><i /><i /></button>
        </nav>
      </div>
      <nav id="mnav" className={open ? "mnav open" : "mnav"} aria-hidden={!open}>
        {LINKS.map(([id, key]) => (
          <a key={id} href={`#${id}`} tabIndex={open ? 0 : -1} className={current === id ? "on" : undefined}
             aria-current={current === id ? "location" : undefined} onClick={() => go(id)}>{t(key)}</a>
        ))}
      </nav>
    </header>
  );
}
