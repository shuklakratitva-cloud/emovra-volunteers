import { useState } from "react";
import { api } from "../api.js";
import { useLang } from "../i18n.jsx";
import PublicSide from "../components/PublicSide.jsx";

/** Public page: anyone can check that an Emovra volunteering certificate is real. */
export default function Verify() {
  const { t, lang } = useLang();
  const fromUrl = new URLSearchParams(window.location.search).get("id") || "";
  const [id, setId] = useState(fromUrl);
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const locale = lang === "hi" ? "hi-IN" : "en-IN";

  async function check(e) {
    e?.preventDefault();
    const clean = id.trim().toUpperCase();
    if (!clean) return;
    setBusy(true);
    setRes(null);
    try {
      setRes(await api(`/volunteer-cert/${encodeURIComponent(clean)}`));
    } catch (e2) {
      setRes({ valid: false, msg: e2.status === 404 ? t("No certificate with this ID.") : e2.status === 400 ? t("That doesn't look like a certificate ID (EMV- and 8 letters/numbers).") : e2.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="public">
      <PublicSide title={<h1>{t("Check a")} <em>{t("certificate.")}</em></h1>}>
        <p>{t("Every Emovra volunteering certificate has an ID like EMV-1A2B3C4D. Type it here to see if it is real.")}</p>
      </PublicSide>
      <main className="public-main">
        <form className="card" onSubmit={check}>
          <h2 className="section-title">{t("Certificate check")}</h2>
          <div className="field">
            <label htmlFor="cid">{t("Certificate ID")}</label>
            <input id="cid" className="input" placeholder="EMV-1A2B3C4D" value={id} onChange={(e) => setId(e.target.value)} autoCapitalize="characters" />
          </div>
          <button className="btn block" disabled={busy || !id.trim()}>{busy ? t("Checking…") : t("Check")}</button>

          {res && (res.valid ? (
            <div className="alert ok" style={{ marginTop: 16 }}>
              <b>✓ {t("This certificate is real.")}</b>
              <div style={{ marginTop: 6 }}>
                {t("Issued to {name} on {date}. They helped {n} students as an unpaid Emovra volunteer.", {
                  name: res.name,
                  date: res.issuedAt ? new Date(res.issuedAt).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" }) : "—",
                  n: res.helped,
                })}
              </div>
            </div>
          ) : (
            <div className="alert err" style={{ marginTop: 16 }}><b>✗ {t("Not found.")}</b> {res.msg}</div>
          ))}
          <p className="small muted" style={{ textAlign: "center", marginBottom: 0 }}>
            <a href="/">{t("Emovra Volunteers")}</a>
          </p>
        </form>
      </main>
    </div>
  );
}
