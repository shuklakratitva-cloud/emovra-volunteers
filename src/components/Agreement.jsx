import { useLang } from "../i18n.jsx";

export const AGREEMENT_VERSION = "2026-12-23";

export const AGREEMENT_TERMS = [
  "Volunteering with Emovra is unpaid. I am not an employee, contractor or agent of Emovra, and I won't receive money or benefits for it.",
  "I am a peer listener, not a therapist, counsellor or doctor. I won't diagnose anyone, give medical advice or suggest medicines.",
  "Everything a student shares stays confidential. I won't copy, screenshot, save or share chats, and I won't talk about them outside Emovra.",
  "I will only talk to students inside Emovra. I won't share or ask for phone numbers, social media, addresses or meetings.",
  "If a student may be in danger, or I learn of sexual abuse of a child, I will escalate it to the Emovra team straight away using the buttons in the app. Under POCSO, such abuse must be reported.",
  "Emovra stores my application, certificate, chats, points and alerts setup to run the service and keep students safe. My name and certificate ID can be checked by anyone on the certificate check page.",
  "Emovra can review my chats, and can pause or remove me at any time, especially if I break this agreement or the code of conduct.",
  "I am responsible for what I write. Emovra may change these terms; I'll be asked to accept big changes again.",
];

/** The volunteer agreement, shown folded on the application form. */
export default function Agreement() {
  const { t } = useLang();
  return (
    <details className="agreement">
      <summary>{t("Read the volunteer agreement")}</summary>
      <ol>
        {AGREEMENT_TERMS.map((term) => <li key={term}>{t(term)}</li>)}
      </ol>
    </details>
  );
}
