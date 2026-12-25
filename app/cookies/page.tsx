import Link from "next/link";

export default function CookiesPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-6 text-sm leading-relaxed">
      <Link href="/login" className="text-xs font-medium underline">← Back to Partner Portal</Link>
      <h1 className="text-3xl font-bold tracking-tight">Cookie Policy</h1>
      <p className="text-xs opacity-70">Last updated: December 25, 2026</p>
      <p>The Miordr Agency Partner Portal uses minimal browser storage:</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><code>miordr_agency_token</code> (Strictly Necessary): Authenticates your partner session.</li>
        <li><code>miordr_agency_cookie_consent_v1</code> (Strictly Necessary): Remembers your cookie consent choice.</li>
      </ul>
      <p>No non-essential tracking scripts are enabled unless you explicitly opt in.</p>
    </main>
  );
}
