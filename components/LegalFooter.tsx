import Link from "next/link";

export function LegalFooter() {
  return (
    <footer
      className="w-full border-t py-6 px-6 text-xs"
      style={{ borderColor: "var(--vh-border)", color: "var(--vh-slate)" }}
    >
      <div className="max-w-[960px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>© {new Date().getFullYear()} Miordr · Tamil Nadu, India. All rights reserved.</span>
        <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <Link href="/terms" className="hover:underline">Terms</Link>
          <Link href="/cookies" className="hover:underline">Cookies</Link>
          <Link href="/refunds" className="hover:underline">Refunds</Link>
          <a href="mailto:support@miordr.com" className="hover:underline">support@miordr.com</a>
        </nav>
      </div>
    </footer>
  );
}
