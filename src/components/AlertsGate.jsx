import { useState } from "react";
import { enableAlerts, alertsState } from "../alerts.js";
import { useLang, LangToggle } from "../i18n.jsx";

const isIOS = () => /iPhone|iPad|iPod/i.test(navigator.userAgent);
const isStandalone = () =>
  window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;

/**
 * Volunteers must allow notifications before they can use the workspace, so a
 * new ticket reaches them as a phone/computer notification even when the site
 * is closed or they are off shift. Shown instead of the workspace until done.
 */
export default function AlertsGate({ onDone, onSignOut }) {
  const { t } = useLang();
  const [state, setState] = useState(alertsState());
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  async function allow() {
    setBusy(true);
    const r = await enableAlerts();
    setState(alertsState());
    setResult(r);
    setBusy(false);
    if (r === "push") onDone();
  }

  const iosNeedsInstall = isIOS() && !isStandalone();
  const blocked = state === "denied" || result === "denied";
  const cantPush = !blocked && (state === "unsupported" || result === "unsupported" || result === "tab");

  return (
    <div className="gate">
      <div className="card gate-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="brand" style={{ color: "var(--deep)" }}>🌱 EMOVRA <small>{t("Volunteers")}</small></div>
          <LangToggle />
        </div>
        <div style={{ fontSize: 48, margin: "18px 0 6px" }} aria-hidden="true">🔔</div>
        <h1 className="serif" style={{ fontSize: 32, margin: "0 0 8px" }}>{t("Turn on alerts to continue")}</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          {t("Students can't wait for someone to check a website. Every volunteer must allow notifications, so a new ticket reaches you on this device even when the site is closed or you are off shift.")}
        </p>
        <ul className="small" style={{ paddingLeft: 18, lineHeight: 1.6 }}>
          <li>{t("You'll get one alert per new ticket. RED tickets say so.")}</li>
          <li>{t("If your phone is off or offline, the alert waits and arrives when it's back online.")}</li>
          <li>{t("Alerts never show what a student wrote.")}</li>
        </ul>

        {iosNeedsInstall ? (
          <div className="alert info">
            <b>{t("On iPhone, do this first:")}</b>
            <ol className="small" style={{ margin: "6px 0 0", paddingLeft: 18 }}>
              <li>{t("Open this site in Safari.")}</li>
              <li>{t("Tap the Share button, then “Add to Home Screen”.")}</li>
              <li>{t("Open Emovra Volunteers from the new icon on your home screen, then tap the button below.")}</li>
            </ol>
            <div className="small" style={{ marginTop: 6 }}>{t("iPhones only allow website notifications for sites added to the home screen (iOS 16.4 or newer).")}</div>
          </div>
        ) : blocked ? (
          <div className="alert err">
            <b>{t("Notifications are blocked for this site.")}</b>
            <div className="small" style={{ marginTop: 4 }}>
              {t("Click the lock or settings icon next to the web address, set Notifications to “Allow”, then reload this page.")}
            </div>
            <button className="btn small" style={{ marginTop: 10 }} onClick={() => window.location.reload()}>{t("I've allowed it — reload")}</button>
          </div>
        ) : cantPush ? (
          <div className="alert err">
            <b>{t("This browser can't receive alerts when the site is closed.")}</b>
            <div className="small" style={{ marginTop: 4 }}>{t("Please use Chrome, Edge or Firefox on your computer or Android phone.")}</div>
          </div>
        ) : null}

        {!blocked && !iosNeedsInstall && (
          <button className="btn block" style={{ marginTop: 16 }} disabled={busy} onClick={allow}>
            {busy ? t("Please wait…") : t("Allow notifications")}
          </button>
        )}
        {iosNeedsInstall && (
          <button className="btn block ghost" style={{ marginTop: 16 }} disabled={busy} onClick={allow}>
            {t("I've opened it from the home screen — allow notifications")}
          </button>
        )}
        <p className="small muted" style={{ textAlign: "center", marginBottom: 0 }}>
          {!blocked && <>{t("Your browser will ask — choose “Allow”.")}{" "}</>}
          <button className="linkish small" onClick={onSignOut}>{t("Sign out")}</button>
        </p>
      </div>
    </div>
  );
}
