import { useEffect, useRef } from "react";
import { useLang } from "../lang.jsx";

/* `order` is null while closed, or { amount, waHref, payHref } while open. */
export default function PayDialog({ order, onClose }) {
  const { t, cur } = useLang();
  const dlg = useRef(null);

  useEffect(() => {
    const d = dlg.current;
    if (order && !d.open) { d.showModal ? d.showModal() : d.setAttribute("open", ""); }
    if (!order && d.open) { d.close ? d.close() : d.removeAttribute("open"); }
  }, [order]);

  return (
    <dialog ref={dlg} onClose={onClose}>
      <h3>{t("pay_h")}</h3>
      <p><span>{t("pay_p")}</span> <b><span>{order?.amount}</span> <span className="cur">{cur}</span></b> <span>{t("pay_p2")}</span></p>
      <ol>
        <li>{t("pay_1")}</li>
        <li>{t("pay_2")}</li>
        <li>{t("pay_3")}</li>
      </ol>
      <div className="acts">
        <a className="btn" href={order?.payHref} target="_blank" rel="noopener">{t("pay_btn")}</a>
        <a className="btn ghost" href={order?.waHref} target="_blank" rel="noopener">{t("wa_btn")}</a>
      </div>
      <p style={{ marginTop: 16 }}><button type="button" className="lang" onClick={onClose}>{t("close")}</button></p>
    </dialog>
  );
}
