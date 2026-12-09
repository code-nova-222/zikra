import { useState } from "react";
import config from "../config.js";
import { TPL } from "../i18n.js";
import { useLang } from "../lang.jsx";

const EMPTY = { name: "", phone: "", who: "", date: "", custom: "", story: "", puzzles: "", extra: "", speed: "standard" };
const START = { idea: "my own idea", create: "create one for me" };
const REQUIRED = ["name", "phone", "who", "date"];

/* Builds the pre-filled WhatsApp message (always in English, like before). */
function buildMessage(f, template, ref, amount) {
  const lines = [
    `*Zikra order ${ref}*`,
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `Start from: ${START[template] || `something like the ${template} example (${TPL[template].en[0]})`}`,
  ];
  if (template === "custom") lines.push(`Custom event: ${f.custom || "-"}`);
  lines.push(
    `For: ${f.who}`,
    `Date: ${f.date}`,
    `Delivery: ${f.speed === "fast" ? "1 day" : "2 days"} - ${amount} EGP`,
    `Story: ${f.story || "-"}`,
    `Puzzles/questions: ${f.puzzles || "-"}`,
    `Colors/song: ${f.extra || "-"}`,
    "",
    "I will attach the InstaPay screenshot and my photos."
  );
  return lines.join("\n");
}

export default function OrderForm({ template, setTemplate, onSubmit }) {
  const { t, cur, tname } = useLang();
  const [f, setF] = useState(EMPTY);
  const [error, setError] = useState(false);

  const set = (e) => setF((old) => ({ ...old, [e.target.name]: e.target.value }));
  const amount = config.prices[f.speed];

  const submit = (e) => {
    e.preventDefault();
    const ok = REQUIRED.every((k) => f[k].trim());
    setError(!ok);
    if (!ok) return;
    const ref = "ZK" + Date.now().toString(36).toUpperCase().slice(-5);
    onSubmit({
      amount,
      waHref: `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(buildMessage(f, template, ref, amount))}`,
      payHref: config.instapayLink,
    });
  };

  return (
    <section id="order" className="soft">
      <div className="wrap">
        <div className="head">
          <h2>{t("or_h")}</h2>
          <p className="lead">{t("or_p")}</p>
        </div>
        <form onSubmit={submit} noValidate>
          <div className="row">
            <label><span>{t("l_name")}</span><input name="name" value={f.name} onChange={set} required autoComplete="name" /></label>
            <label><span>{t("l_phone")}</span><input name="phone" value={f.phone} onChange={set} required type="tel" inputMode="tel" autoComplete="tel" dir="ltr" /></label>
          </div>
          <div className="row">
            <label><span>{t("l_tpl")}</span>
              <select name="template" value={template} onChange={(e) => setTemplate(e.target.value)}>
                <option value="idea">{t("st_idea")}</option>
                <option value="create">{t("st_create")}</option>
                <optgroup label={t("st_like")}>
                  {config.templates.map((tp) => <option key={tp.id} value={tp.id}>{TPL[tp.id].e} {tname(tp.id)}</option>)}
                </optgroup>
              </select>
            </label>
            <label><span>{t("l_who")}</span><input name="who" value={f.who} onChange={set} required /></label>
          </div>
          <div className="row">
            <label><span>{t("l_date")}</span><input name="date" value={f.date} onChange={set} type="date" required /></label>
            {template === "custom" && (
              <label><span>{t("l_custom")}</span><input name="custom" value={f.custom} onChange={set} placeholder={t("ph_custom")} /></label>
            )}
          </div>
          <label><span>{t("l_story")}</span><small>{t("l_story_h")}</small>
            <textarea name="story" value={f.story} onChange={set} /></label>
          <label><span>{t("l_puz")}</span><small>{t("l_puz_h")}</small>
            <textarea name="puzzles" value={f.puzzles} onChange={set} /></label>
          <label><span>{t("l_music")}</span><input name="extra" value={f.extra} onChange={set} /></label>
          <fieldset>
            <legend>{t("l_speed")}</legend>
            <div className="speed">
              <label><input type="radio" name="speed" value="standard" checked={f.speed === "standard"} onChange={set} />
                <span><span>{t("sp1")}</span> · <b>{config.prices.standard}</b> <span className="cur">{cur}</span></span></label>
              <label><input type="radio" name="speed" value="fast" checked={f.speed === "fast"} onChange={set} />
                <span><span>{t("sp2")}</span> · <b>{config.prices.fast}</b> <span className="cur">{cur}</span></span></label>
            </div>
          </fieldset>
          <div className="total"><span>{t("total")}</span><span><span>{amount}</span> <span className="cur">{cur}</span></span></div>
          {error && <p className="err" role="alert">{t("err")}</p>}
          <button className="btn" type="submit">{t("submit")}</button>
        </form>
      </div>
    </section>
  );
}
