import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { AR, EN, CUR, TPL } from "./i18n.js";

const LangContext = createContext(null);
export const useLang = () => useContext(LangContext);

export const prefersReducedMotion = () =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function readSaved() {
  try { return localStorage.getItem("zikra-lang") === "en" ? "en" : "ar"; } catch { return "ar"; }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(readSaved);

  // Keep <html lang/dir>, the tab title and the saved choice in sync.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = (lang === "ar" ? AR : EN).title;
    try { localStorage.setItem("zikra-lang", lang); } catch { /* storage may be blocked */ }
  }, [lang]);

  const value = useMemo(() => {
    const dict = lang === "ar" ? AR : EN;
    return {
      lang,
      toggle: () => setLang((l) => (l === "ar" ? "en" : "ar")),
      t: (k) => dict[k],
      cur: CUR[lang],
      tname: (id) => TPL[id][lang][0],
      tdesc: (id) => TPL[id][lang][1],
    };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
