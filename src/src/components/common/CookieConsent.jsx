import { useState } from "react";
import { Link } from "react-router-dom";
import { getCookieConsent, setCookieConsent } from "../../utils/tracking";

/**
 * Lightweight, privacy-conscious cookie consent banner.
 */
export default function CookieConsent() {
  const [visible, setVisible] = useState(() => !getCookieConsent());

  if (!visible) return null;

  const handleChoice = (choice) => {
    setCookieConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie Consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 rounded-2xl bg-brand-navy text-white p-5 shadow-2xl border border-white/15 space-y-3"
    >
      <p className="text-xs text-slate-200 leading-relaxed">
        Prosync Global uses essential cookies for site functionality and optional analytics cookies (GA4) to improve our research portal. Read our{" "}
        <Link to="/privacy-policy" className="underline text-brand-orange-light">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link to="/cookie-notice" className="underline text-brand-orange-light">
          Cookie Notice
        </Link>
        .
      </p>
      <div className="flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice("declined")}
          className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-200 border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="px-4 py-1.5 rounded-full text-xs font-semibold bg-brand-orange hover:bg-brand-orange-hover text-white transition-colors cursor-pointer"
        >
          Accept Analytics
        </button>
      </div>
    </div>
  );
}
