import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-6 text-sm leading-relaxed">
      <Link href="/login" className="text-xs font-medium underline">← Back to Partner Portal</Link>
      <h1 className="text-3xl font-bold tracking-tight">Partner Terms &amp; Conditions</h1>
      <p className="text-xs opacity-70">Last updated: December 25, 2026</p>
      <p>By registering as a Miordr Agency Partner, you agree to these terms.</p>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">1. Commissions &amp; Payouts</h2>
        <p>Commission tiers (15% / 20% / 25%) apply only to verified, paid, non-refunded client store subscriptions linked to your agency key. Payouts are subject to applicable taxes (GST/TDS) and invoice verification.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">2. Client Store Compliance</h2>
        <p>Agencies must ensure client storefronts display accurate Privacy, Terms, Refund, and Shipping policies, use properly licensed media, and avoid fake reviews or misleading claims.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">3. Security &amp; Acceptable Use</h2>
        <p>Keep your agency key and login credentials confidential. Misuse, self-referral abuse, or unlawful activity may result in account suspension and forfeiture of unpaid commissions.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">4. Governing Law</h2>
        <p>Governed by the laws of India, subject to the jurisdiction of courts in Tamil Nadu, India.</p>
      </section>
    </main>
  );
}
