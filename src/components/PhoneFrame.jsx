import { useEffect, useLayoutEffect, useRef, useState } from "react";

const BASE_WIDTH = 390; // the templates are designed for a 390px-wide phone

/* A phone mockup that shows a template in an iframe.
   - the iframe loads only when the phone is near the viewport (or immediately with `eager`)
   - the iframe is scaled to fit whatever width the phone has */
export default function PhoneFrame({ src, title, eager = false }) {
  const phone = useRef(null);
  const screen = useRef(null);
  const frame = useRef(null);
  const [load, setLoad] = useState(eager);

  useEffect(() => { if (eager) setLoad(true); }, [eager]);

  useEffect(() => {
    if (load) return;
    if (!("IntersectionObserver" in window)) { setLoad(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setLoad(true); io.disconnect(); }
    }, { rootMargin: "300px" });
    io.observe(phone.current);
    return () => io.disconnect();
  }, [load]);

  useLayoutEffect(() => {
    const s = screen.current, f = frame.current;
    const fit = () => {
      const sc = s.clientWidth / BASE_WIDTH;
      if (!sc) return;
      f.style.transform = `scale(${sc})`;
      f.style.height = `${s.clientHeight / sc}px`;
    };
    fit();
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(fit) : null;
    ro?.observe(s);
    addEventListener("resize", fit);
    addEventListener("load", fit);
    return () => { ro?.disconnect(); removeEventListener("resize", fit); removeEventListener("load", fit); };
  }, []);

  return (
    <div className="phone" ref={phone}>
      <div className="screen" ref={screen}>
        <iframe ref={frame} src={load ? src : undefined} title={title} />
      </div>
    </div>
  );
}
