"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AgencyLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/agency/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }
      localStorage.setItem("miordr_agency_token", data.token);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-12"
      style={{ backgroundColor: "var(--vh-bg)" }}
    >
      <div
        className="w-full max-w-[420px] p-6 md:p-8 space-y-6"
        style={{
          backgroundColor: "var(--vh-surface)",
          border: "1px solid var(--vh-border)",
          borderRadius: "var(--radius-default)",
          boxShadow: "var(--shadow-default)",
        }}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2.5 mb-4">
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
          <h1 className="text-2xl font-semibold leading-tight">Sign in to partner panel</h1>
          <p className="text-sm" style={{ color: "var(--vh-slate-dark)" }}>
            Manage client stores, copy your agency key, and track commissions.
          </p>
        </div>

        {error && (
          <div
            className="px-3.5 py-2.5 text-xs rounded-lg"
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
            <label htmlFor="login-email" className="block text-sm font-medium mb-1.5" style={{ color: "var(--vh-navy)" }}>
              Work email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            <label htmlFor="login-password" className="block text-sm font-medium mb-1.5" style={{ color: "var(--vh-navy)" }}>
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full h-[42px] px-3.5 text-sm rounded-lg transition-colors"
              style={{
                backgroundColor: "var(--vh-surface)",
                border: "1px solid var(--vh-border)",
                color: "var(--vh-navy)",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[42px] px-5 text-sm font-medium text-white rounded-lg disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
            style={{ backgroundColor: "var(--vh-navy)" }}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="text-sm text-center" style={{ color: "var(--vh-slate)" }}>
          New agency?{" "}
          <Link
            href="/register"
            className="font-medium hover:underline"
            style={{ color: "var(--vh-sage)" }}
          >
            Join partner program free
          </Link>
        </p>
      </div>
    </div>
  );
}
