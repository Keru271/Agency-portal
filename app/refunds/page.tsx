import Link from "next/link";

export default function RefundsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-6 text-sm leading-relaxed">
      <Link href="/login" className="text-xs font-medium underline">← Back to Partner Portal</Link>
      <h1 className="text-3xl font-bold tracking-tight">Refund &amp; Commission Adjustment Policy</h1>
      <p className="text-xs opacity-70">Last updated: December 25, 2026</p>
      <p>The Miordr Agency Partner Program has no joining fee. When a referred merchant receives a refund, chargeback, or billing reversal, the corresponding partner commission for that invoice is reversed or adjusted from future payouts.</p>
      <p>For billing inquiries, contact <a href="mailto:support@miordr.com" className="underline">support@miordr.com</a>.</p>
    </main>
  );
}
