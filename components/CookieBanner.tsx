"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "miordr_agency_cookie_consent_v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const save = (analytics: boolean) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ necessary: true, analytics, timestamp: new Date().toISOString() })
      );
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie and Privacy Consent"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-xl bg-slate-900 text-white border border-slate-700 p-4 shadow-2xl space-y-3"
    >
      <p className="text-xs text-slate-200 leading-relaxed">
        We use essential storage to keep your partner session secure and optional analytics only if you accept. Read our{" "}
        <Link href="/cookies" className="underline text-sky-300">Cookie Policy</Link> and{" "}
        <Link href="/privacy" className="underline text-sky-300">Privacy Policy</Link>.
      </p>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => save(false)}
          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-slate-600 cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => save(true)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-900 hover:bg-slate-100 cursor-pointer"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
