"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building2, Check, Eye, EyeOff } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AgencyRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    website: "",
    city: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (!acceptedTerms) {
      setError("Please agree to the Terms & Conditions and Privacy Policy");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/agency/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }
      localStorage.setItem("miordr_agency_token", data.token);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-12"
      style={{ backgroundColor: "var(--vh-bg)" }}
    >
      <div className="w-full max-w-[960px] grid md:grid-cols-12 gap-12 items-start">
        {/* Left: Editorial Partner Brief */}
        <div className="md:col-span-5 space-y-8 pt-2">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white"
              style={{ backgroundColor: "var(--vh-navy)" }}
            >
              <Building2 className="w-5 h-5" />
            </div>
            <span
              className="text-base font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-sans-headline)", color: "var(--vh-navy)" }}
            >
              Miordr Partner
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-[32px] font-bold leading-[1.2] tracking-tight">
              Launch client stores in days, earn recurring commission.
            </h1>
            <p className="text-base leading-[1.6]" style={{ color: "var(--vh-slate-dark)" }}>
              Join free as an IT agency partner. Receive your unique key, build storefronts without backend overhead, and earn on every store bill.
            </p>
          </div>

          <ul className="space-y-3 text-sm" style={{ color: "var(--vh-navy)" }}>
            <li className="flex items-center gap-3">
              <Check className="w-4 h-4 shrink-0" style={{ color: "var(--vh-sage)" }} />
              <span>Zero joining fee for all agencies</span>
            </li>
            <li className="flex items-center gap-3">
              <Check className="w-4 h-4 shrink-0" style={{ color: "var(--vh-sage)" }} />
              <span>15% commission for 1 to 15 stores</span>
            </li>
            <li className="flex items-center gap-3">
              <Check className="w-4 h-4 shrink-0" style={{ color: "var(--vh-sage)" }} />
              <span>20% commission for 16 to 35 stores</span>
            </li>
            <li className="flex items-center gap-3">
              <Check className="w-4 h-4 shrink-0" style={{ color: "var(--vh-sage)" }} />
              <span>25% commission for 36 or more stores</span>
            </li>
          </ul>

          <p className="text-sm" style={{ color: "var(--vh-slate)" }}>
            Already registered?{" "}
            <Link
              href="/login"
              className="font-medium hover:underline"
              style={{ color: "var(--vh-sage)" }}
            >
              Sign in to partner panel
            </Link>
          </p>
        </div>

        {/* Right: Registration Surface */}
        <div
          className="md:col-span-7 p-6 md:p-8"
          style={{
            backgroundColor: "var(--vh-surface)",
            border: "1px solid var(--vh-border)",
            borderRadius: "var(--radius-default)",
            boxShadow: "var(--shadow-default)",
          }}
        >
          <h2 className="text-xl font-semibold mb-6">Create agency account</h2>

          {error && (
            <div
              className="mb-5 px-3.5 py-2.5 text-xs rounded-lg"
              style={{
                backgroundColor: "var(--vh-error-bg)",
                color: "var(--vh-error)",
                border: "1px solid var(--vh-error)",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="agency-name" className="block text-sm font-medium mb-1.5" style={{ color: "var(--vh-navy)" }}>
                Agency or company name
              </label>
              <input
                id="agency-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="PixelCraft IT Solutions"
                className="w-full h-[42px] px-3.5 text-sm rounded-lg transition-colors"
                style={{
                  backgroundColor: "var(--vh-surface)",
                  border: "1px solid var(--vh-border)",
                  color: "var(--vh-navy)",
                }}
              />
            </div>

            <div>
              <label htmlFor="agency-email" className="block text-sm font-medium mb-1.5" style={{ color: "var(--vh-navy)" }}>
                Work email
              </label>
              <input
                id="agency-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="founder@agency.in"
                className="w-full h-[42px] px-3.5 text-sm rounded-lg transition-colors"
                style={{
                  backgroundColor: "var(--vh-surface)",
                  border: "1px solid var(--vh-border)",
                  color: "var(--vh-navy)",
                }}
              />
            </div>

            <div>
              <label htmlFor="agency-password" className="block text-sm font-medium mb-1.5" style={{ color: "var(--vh-navy)" }}>
                Password
              </label>
              <div className="relative">
                <input
                  id="agency-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Minimum 6 characters"
                  className="w-full h-[42px] px-3.5 pr-10 text-sm rounded-lg transition-colors"
                  style={{
                    backgroundColor: "var(--vh-surface)",
                    border: "1px solid var(--vh-border)",
                    color: "var(--vh-navy)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ color: "var(--vh-slate)" }}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="agency-confirm-password" className="block text-sm font-medium mb-1.5" style={{ color: "var(--vh-navy)" }}>
                Confirm password
              </label>
              <div className="relative">
                <input
                  id="agency-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="w-full h-[42px] px-3.5 pr-10 text-sm rounded-lg transition-colors"
                  style={{
                    backgroundColor: "var(--vh-surface)",
                    border: `1px solid ${confirmPassword && form.password !== confirmPassword
                      ? "var(--vh-error)"
                      : "var(--vh-border)"
                      }`,
                    color: "var(--vh-navy)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ color: "var(--vh-slate)" }}
                  aria-label={
                    showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {confirmPassword && form.password !== confirmPassword && (
                <p className="mt-1 text-xs" style={{ color: "var(--vh-error)" }}>
                  Passwords do not match
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="agency-phone" className="block text-sm font-medium mb-1.5" style={{ color: "var(--vh-navy)" }}>
                  Phone
                </label>
                <input
                  id="agency-phone"
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full h-[42px] px-3.5 text-sm rounded-lg transition-colors"
                  style={{
                    backgroundColor: "var(--vh-surface)",
                    border: "1px solid var(--vh-border)",
                    color: "var(--vh-navy)",
                  }}
                />
              </div>
              <div>
                <label htmlFor="agency-city" className="block text-sm font-medium mb-1.5" style={{ color: "var(--vh-navy)" }}>
                  City
                </label>
                <input
                  id="agency-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Surat"
                  className="w-full h-[42px] px-3.5 text-sm rounded-lg transition-colors"
                  style={{
                    backgroundColor: "var(--vh-surface)",
                    border: "1px solid var(--vh-border)",
                    color: "var(--vh-navy)",
                  }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="agency-website" className="block text-sm font-medium mb-1.5" style={{ color: "var(--vh-navy)" }}>
                Website
              </label>
              <input
                id="agency-website"
                type="url"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                placeholder="https://youragency.in"
                className="w-full h-[42px] px-3.5 text-sm rounded-lg transition-colors"
                style={{
                  backgroundColor: "var(--vh-surface)",
                  border: "1px solid var(--vh-border)",
                  color: "var(--vh-navy)",
                }}
              />
            </div>

            <label htmlFor="agency-terms" className="flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer pt-1" style={{ color: "var(--vh-slate-dark)" }}>
              <input
                id="agency-terms"
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 rounded border-slate-300"
              />
              <span>
                I agree to the{" "}
                <Link href="/terms" className="underline font-medium" style={{ color: "var(--vh-navy)" }}>
                  Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline font-medium" style={{ color: "var(--vh-navy)" }}>
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <button
              type="submit"
              disabled={loading || !acceptedTerms}
              className="w-full h-[42px] px-5 text-sm font-medium text-white rounded-lg disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors mt-2"
              style={{ backgroundColor: "var(--vh-navy)" }}
            >
              {loading ? "Creating account..." : "Join free and get agency key"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
