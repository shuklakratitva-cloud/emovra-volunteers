import { useState } from "react";
import { useLang } from "../i18n.jsx";

/** Handing a chat back, with an optional note for whoever takes it next. */
export default function HandoverModal({ busy, error, onEdit, onCancel, onConfirm }) {
  const { t } = useLang();
  const [note, setNote] = useState("");
  return (
    <div className="modal-back" onClick={onCancel}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="ho-title" onClick={(e) => e.stopPropagation()}>
        <h3 className="serif" id="ho-title" style={{ fontSize: 26 }}>{t("Hand this chat back")}</h3>
        <p className="small muted">{t("That's always okay. A short note helps the next volunteer, so the student doesn't have to start again.")}</p>
        <label className="small" htmlFor="ho-note" style={{ fontWeight: 600 }}>{t("Note for the next volunteer (optional)")}</label>
        <textarea id="ho-note" className="textarea" rows={3} maxLength={300} autoFocus value={note}
          placeholder={t("e.g. Worried about maths boards. Wants to be listened to, not given advice.")}
          onChange={(e) => { setNote(e.target.value); onEdit(); }} />
        <p className="small muted">{t("The student won't see this. Leave out names, school and numbers.")}</p>
        {error && <div className="small" role="alert" style={{ color: "var(--red)" }}>{error}</div>}
        <div style={{ display: "flex", gap: 8, marginTop: 14, justifyContent: "flex-end" }}>
          <button className="btn ghost" onClick={onCancel}>{t("Keep chatting")}</button>
          <button className="btn" disabled={busy} onClick={() => onConfirm(note.trim())}>{t("Hand back")}</button>
        </div>
      </div>
    </div>
  );
}
