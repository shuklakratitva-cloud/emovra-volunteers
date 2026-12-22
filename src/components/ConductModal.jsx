import { useState } from "react";
import { api } from "../api.js";
import { useLang } from "../i18n.jsx";

export const CONDUCT_RULES = [
  "I will only talk to students on Emovra. I will never move a chat to WhatsApp, Instagram, phone or anywhere else.",
  "I will never ask for or share names, school, class, phone numbers, addresses, social media or photos.",
  "I will never try to meet a student, in person or online.",
  "I will not judge, lecture, preach or push my own beliefs on anyone.",
  "I am not a counsellor or doctor. I will not diagnose or give medical advice.",
  "I will not promise to keep secrets. If someone may be in danger, I will pass it to the Emovra team.",
  "I will keep everything I read private and never screenshot or share a conversation.",
  "I understand volunteering is unpaid, and that breaking these rules means I will be removed.",
];

/** Code of conduct every volunteer accepts once, before their first ticket. */
export default function ConductModal({ onDone, onClose }) {
  const { t } = useLang();
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function accept() {
    setBusy(true);
    setErr("");
    try {
      const r = await api("/volunteer/conduct", { method: "POST", body: { agree: true } });
      onDone(r.conductAgreedAt);
    } catch (e) {
      setErr(e.message);
      setBusy(false);
    }
  }

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal conduct" role="dialog" aria-labelledby="cc-title" onClick={(e) => e.stopPropagation()}>
        <h3 id="cc-title" className="serif" style={{ fontSize: 28 }}>{t("Code of conduct")}</h3>
        <p className="small muted" style={{ marginTop: 4 }}>{t("Read this once before your first ticket. It keeps students — and you — safe.")}</p>
        <ol className="rules small">
          {CONDUCT_RULES.map((r) => <li key={r}>{t(r)}</li>)}
        </ol>
        <label className="small" style={{ display: "flex", gap: 8, alignItems: "flex-start", margin: "12px 0" }}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3 }} />
          <span><b>{t("I have read the code of conduct and I agree to follow it.")}</b></span>
        </label>
        {err && <div className="alert err">{err}</div>}
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button className="btn ghost" onClick={onClose}>{t("Later")}</button>
          <button className="btn" disabled={!agree || busy} onClick={accept}>{busy ? t("Sending…") : t("I agree")}</button>
        </div>
      </div>
    </div>
  );
}
