import { useLang } from "../lang.jsx";

export default function Header() {
  const { t, toggle } = useLang();
  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href="#"><span className="mark">✦</span><span>{t("brand")}</span></a>
        <nav className="nav">
          <a href="#features">{t("nav_features")}</a>
          <a href="#templates">{t("nav_templates")}</a>
          <a href="#pricing">{t("nav_pricing")}</a>
          <a className="pill" href="#order">{t("nav_order")}</a>
          <button className="lang" type="button" aria-label="Switch language" onClick={toggle}>{t("langBtn")}</button>
        </nav>
      </div>
    </header>
  );
}
