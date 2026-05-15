"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

// Placeholder — Lisa will create a new GA4 property for this site and the
// measurement ID will be swapped in. Without a valid ID, gtag still loads
// but reports nothing to a real property.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
const CONSENT_KEY = "hpc-analytics-consent";

type Decision = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export default function Analytics() {
  const [decision, setDecision] = useState<Decision | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    try {
      const stored = localStorage.getItem(CONSENT_KEY);
      if (stored === "granted" || stored === "denied") {
        setDecision(stored);
        window.gtag?.("consent", "update", { analytics_storage: stored });
      }
    } catch {
      /* localStorage unavailable */
    }
  }, []);

  const decide = (value: Decision) => {
    setDecision(value);
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* ignore */
    }
    window.gtag?.("consent", "update", { analytics_storage: value });
  };

  if (!GA_ID) {
    return null; // No analytics until measurement ID is configured.
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
});
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
      </Script>

      {hydrated && decision === null && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-4 shadow-lg sm:left-auto sm:right-4"
        >
          <p className="text-sm text-slate-700">
            We use Google Analytics cookies to count visits and see which pages
            are useful. You can accept or decline. See our{" "}
            <a
              href="/privacy"
              className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            >
              privacy policy
            </a>
            .
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => decide("granted")}
              className="flex-1 rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => decide("denied")}
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-slate-400"
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
