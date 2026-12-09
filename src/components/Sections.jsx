import config from "../config.js";
import { useLang } from "../lang.jsx";

export function Features() {
  const { t } = useLang();
  const tiles = [
    { n: 1, ico: "🧩", cls: "tile t-wide" },
    { n: 2, ico: "📸", cls: "tile" },
    { n: 3, ico: "💌", cls: "tile" },
    { n: 4, ico: "⏳", cls: "tile" },
    { n: 5, ico: "💬", cls: "tile" },
    { n: 6, ico: "🎁", cls: "tile t-wide gift" },
  ];
  return (
    <section id="features">
      <div className="wrap">
        <div className="head">
          <h2>{t("ft_h")}</h2>
          <p className="lead">{t("ft_p")}</p>
        </div>
        <div className="bento">
          {tiles.map(({ n, ico, cls }) => (
            <article className={cls} key={n}>
              <span className="ico">{ico}</span>
              <h3>{t(`b${n}h`)}</h3>
              <p>{t(`b${n}p`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t } = useLang();
  return (
    <section id="how" className="soft">
      <div className="wrap">
        <div className="head"><h2>{t("how_h")}</h2></div>
        <ol className="steps">
          {[1, 2, 3, 4].map((n) => (
            <li key={n}><h3>{t(`s${n}h`)}</h3><p>{t(`s${n}p`)}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Pricing() {
  const { t, cur } = useLang();
  const plans = [
    { cls: "plan", title: "pl1", when: "pl1d", price: config.prices.standard, feats: ["f1", "f2", "f3", "f4"] },
    { cls: "plan hot", title: "pl2", when: "pl2d", price: config.prices.fast, feats: ["f5", "f6", "f7"] },
  ];
  return (
    <section id="pricing">
      <div className="wrap">
        <div className="head">
          <h2>{t("pr_h")}</h2>
          <p className="lead">{t("pr_p")}</p>
        </div>
        <div className="plans">
          {plans.map((p) => (
            <div className={p.cls} key={p.title}>
              <h3>{t(p.title)}</h3>
              <div className="price"><span>{p.price}</span><small className="cur">{cur}</small></div>
              <p className="when">{t(p.when)}</p>
              <ul>{p.feats.map((f) => <li key={f}>{t(f)}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useLang();
  return (
    <section id="faq">
      <div className="wrap">
        <div className="head"><h2>{t("faq_h")}</h2></div>
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <details key={n}><summary>{t(`q${n}`)}</summary><p>{t(`a${n}`)}</p></details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer>
      <div className="wrap">
        <p className="made">{t("foot")}</p>
        <p className="copy">© {new Date().getFullYear()} <b>CodeNova</b>. <span>{t("rights")}</span></p>
      </div>
    </footer>
  );
}
