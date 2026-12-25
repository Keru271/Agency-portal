import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-6 text-sm leading-relaxed">
      <Link href="/login" className="text-xs font-medium underline">← Back to Partner Portal</Link>
      <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="text-xs opacity-70">Last updated: December 25, 2026</p>
      <p>
        <strong>Miordr</strong> collects agency registration details (agency name, work email, password hash, and optional phone, city, and website) strictly to provision your partner account, assign your unique agency key, and calculate tiered commissions.
      </p>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Data Use &amp; Retention</h2>
        <p>We process only necessary account data. Financial payout records are retained as required by applicable tax laws. We do not sell personal data.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Your Rights (DPDP Act 2023 &amp; GDPR)</h2>
        <p>You may request access, correction, export, or deletion of your data by emailing <a href="mailto:support@miordr.com" className="underline">support@miordr.com</a>.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Contact &amp; Grievance Redressal</h2>
        <p>Miordr · Tamil Nadu, India · <a href="mailto:support@miordr.com" className="underline">support@miordr.com</a>.</p>
      </section>
    </main>
  );
}
