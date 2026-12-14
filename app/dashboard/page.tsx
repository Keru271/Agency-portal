"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  Copy,
  Check,
  Store,
  IndianRupee,
  Clock,
  TrendingUp,
  LogOut,
  Info,
  ExternalLink,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL || "http://localhost:3000";

function formatMoney(minor: number, currency = "INR") {
  const amount = minor / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function AgencyDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState<"ALL" | "PENDING">("ALL");

  const fetchDashboard = async () => {
    const token = localStorage.getItem("miordr_agency_token");
    if (!token) {
      router.push("/login");
      return;
    }
    try {
      const res = await fetch(`${API_URL}/api/agency/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        localStorage.removeItem("miordr_agency_token");
        router.push("/login");
        return;
      }
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const copyKey = () => {
    if (!data?.agency?.agencyKey) return;
    navigator.clipboard.writeText(data.agency.agencyKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem("miordr_agency_token");
    router.push("/login");
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-sm"
        style={{ backgroundColor: "var(--vh-bg)", color: "var(--vh-slate)" }}
      >
        Loading partner panel...
      </div>
    );
  }

  if (!data) return null;

  const { agency, stats, commissions } = data;
  const filteredCommissions =
    filter === "PENDING"
      ? commissions.filter((c: any) => c.paymentStatus === "PENDING" || c.paymentStatus === "OVERDUE")
      : commissions;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--vh-bg)" }}>
      {/* Top Bar */}
      <header
        className="sticky top-0 z-10 px-6 py-4"
        style={{
          backgroundColor: "var(--vh-surface)",
          borderBottom: "1px solid var(--vh-border)",
        }}
      >
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: "var(--vh-navy)" }}
            >
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold leading-tight">{agency.name}</h1>
              <p className="text-xs" style={{ color: "var(--vh-slate)" }}>
                {agency.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg"
              style={{
                backgroundColor: "var(--vh-bg)",
                border: "1px solid var(--vh-border)",
              }}
            >
              <span className="text-xs" style={{ color: "var(--vh-slate)" }}>
                Agency key
              </span>
              <code
                className="text-xs font-medium font-mono-tabular"
                style={{ color: "var(--vh-navy)" }}
              >
                {agency.agencyKey}
              </code>
              <button
                onClick={copyKey}
                className="p-1 rounded hover:bg-slate-200/60 transition-colors cursor-pointer"
                style={{ color: "var(--vh-slate-dark)" }}
                title="Copy agency key"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5" style={{ color: "var(--vh-sage)" }} />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <a
              href={`${CMS_URL}/onboarding?from=agency`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 px-3.5 rounded-lg text-xs font-medium text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              style={{ backgroundColor: "var(--vh-navy)" }}
            >
              GO TO CMS
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleLogout}
              className="h-8 px-3.5 rounded-lg text-xs font-medium flex items-center gap-1.5 hover:bg-slate-100 transition-colors cursor-pointer"
              style={{ color: "var(--vh-slate-dark)" }}
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-6 py-8 space-y-8">
        {/* KPI Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            className="p-6 space-y-2"
            style={{
              backgroundColor: "var(--vh-surface)",
              border: "1px solid var(--vh-border)",
              borderRadius: "var(--radius-default)",
            }}
          >
            <div className="flex items-center justify-between text-xs font-medium" style={{ color: "var(--vh-slate)" }}>
              <span>Total stores</span>
              <Store className="w-4 h-4" style={{ color: "var(--vh-navy)" }} />
            </div>
            <div className="text-2xl font-bold font-mono-tabular" style={{ color: "var(--vh-navy)" }}>
              {stats.totalStores}
            </div>
            <p className="text-xs" style={{ color: "var(--vh-slate)" }}>
              {stats.tierInfo.nextTier
                ? `${stats.tierInfo.storesRemaining} more for ${stats.tierInfo.nextTier}`
                : "Maximum tier unlocked"}
            </p>
          </div>

          <div
            className="p-6 space-y-2"
            style={{
              backgroundColor: "var(--vh-surface)",
              border: "1px solid var(--vh-border)",
              borderRadius: "var(--radius-default)",
            }}
          >
            <div className="flex items-center justify-between text-xs font-medium" style={{ color: "var(--vh-slate)" }}>
              <span>Commission rate</span>
              <TrendingUp className="w-4 h-4" style={{ color: "var(--vh-sage)" }} />
            </div>
            <div className="text-2xl font-bold font-mono-tabular" style={{ color: "var(--vh-sage)" }}>
              {stats.currentCommissionRate}%
            </div>
            <p className="text-xs" style={{ color: "var(--vh-slate)" }}>
              +{stats.defaultPricingMarkupPercent}% default client markup
            </p>
          </div>

          <div
            className="p-6 space-y-2"
            style={{
              backgroundColor: "var(--vh-surface)",
              border: "1px solid var(--vh-border)",
              borderRadius: "var(--radius-default)",
            }}
          >
            <div className="flex items-center justify-between text-xs font-medium" style={{ color: "var(--vh-slate)" }}>
              <span>Earned commission</span>
              <IndianRupee className="w-4 h-4" style={{ color: "var(--vh-sage)" }} />
            </div>
            <div className="text-2xl font-bold font-mono-tabular" style={{ color: "var(--vh-navy)" }}>
              {formatMoney(stats.totalCommissionEarnedMinor)}
            </div>
            <p className="text-xs" style={{ color: "var(--vh-slate)" }}>
              From paid store bills
            </p>
          </div>

          <div
            className="p-6 space-y-2"
            style={{
              backgroundColor: "var(--vh-surface)",
              border: "1px solid var(--vh-border)",
              borderRadius: "var(--radius-default)",
            }}
          >
            <div className="flex items-center justify-between text-xs font-medium" style={{ color: "var(--vh-slate)" }}>
              <span>Pending payments</span>
              <Clock className="w-4 h-4" style={{ color: "var(--vh-warning-text)" }} />
            </div>
            <div className="text-2xl font-bold font-mono-tabular" style={{ color: "var(--vh-warning-text)" }}>
              {stats.pendingPaymentCount}
            </div>
            <p className="text-xs font-mono-tabular" style={{ color: "var(--vh-slate)" }}>
              {formatMoney(stats.pendingCommissionMinor)} pending
            </p>
          </div>
        </section>

        {/* Guidance Banner */}
        <section
          className="px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
          style={{
            backgroundColor: "var(--vh-surface)",
            border: "1px solid var(--vh-border)",
            borderRadius: "var(--radius-default)",
          }}
        >
          <div className="flex items-start md:items-center gap-2.5" style={{ color: "var(--vh-slate-dark)" }}>
            <Info className="w-4 h-4 shrink-0 mt-0.5 md:mt-0" style={{ color: "var(--vh-sage)" }} />
            <span>
              Paste your agency key <strong className="font-mono-tabular">{agency.agencyKey}</strong> when creating a client store. A 20% markup is added to their plan, and your commission is calculated on the final store bill.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0 font-mono-tabular">
            <span
              className="px-2.5 py-1 rounded text-xs"
              style={{ backgroundColor: "var(--vh-bg)", border: "1px solid var(--vh-border)", color: "var(--vh-navy)" }}
            >
              1–15: 15%
            </span>
            <span
              className="px-2.5 py-1 rounded text-xs"
              style={{ backgroundColor: "var(--vh-bg)", border: "1px solid var(--vh-border)", color: "var(--vh-navy)" }}
            >
              16–35: 20%
            </span>
            <span
              className="px-2.5 py-1 rounded text-xs"
              style={{ backgroundColor: "var(--vh-bg)", border: "1px solid var(--vh-border)", color: "var(--vh-navy)" }}
            >
              36+: 25%
            </span>
          </div>
        </section>

        {/* Client Stores & Commissions Table */}
        <section
          className="overflow-hidden"
          style={{
            backgroundColor: "var(--vh-surface)",
            border: "1px solid var(--vh-border)",
            borderRadius: "var(--radius-default)",
          }}
        >
          <div
            className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            style={{ borderBottom: "1px solid var(--vh-border)" }}
          >
            <h2 className="text-base font-semibold">Client stores and commissions</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilter("ALL")}
                className="px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer"
                style={
                  filter === "ALL"
                    ? { backgroundColor: "var(--vh-navy)", color: "#FFFFFF" }
                    : {
                        backgroundColor: "var(--vh-bg)",
                        color: "var(--vh-navy)",
                        border: "1px solid var(--vh-border)",
                      }
                }
              >
                All ({commissions.length})
              </button>
              <button
                onClick={() => setFilter("PENDING")}
                className="px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer"
                style={
                  filter === "PENDING"
                    ? { backgroundColor: "var(--vh-navy)", color: "#FFFFFF" }
                    : {
                        backgroundColor: "var(--vh-bg)",
                        color: "var(--vh-navy)",
                        border: "1px solid var(--vh-border)",
                      }
                }
              >
                Pending payment ({stats.pendingPaymentCount})
              </button>
            </div>
          </div>

          {filteredCommissions.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm" style={{ color: "var(--vh-slate)" }}>
              No stores match this filter. Share your agency key{" "}
              <strong className="font-mono-tabular" style={{ color: "var(--vh-navy)" }}>
                {agency.agencyKey}
              </strong>{" "}
              when creating a new store.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead style={{ backgroundColor: "var(--vh-bg)", color: "var(--vh-slate-dark)" }}>
                  <tr className="text-xs font-medium">
                    <th className="px-6 py-3">Store</th>
                    <th className="px-6 py-3">Plan</th>
                    <th className="px-6 py-3">Final bill (+20%)</th>
                    <th className="px-6 py-3">Commission</th>
                    <th className="px-6 py-3">Payment status</th>
                    <th className="px-6 py-3">Period</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCommissions.map((c: any) => {
                    const statusStyle =
                      c.paymentStatus === "PAID"
                        ? { backgroundColor: "var(--vh-success-bg)", color: "var(--vh-success-text)" }
                        : c.paymentStatus === "OVERDUE"
                        ? { backgroundColor: "var(--vh-error-bg)", color: "var(--vh-error)" }
                        : { backgroundColor: "var(--vh-warning-bg)", color: "var(--vh-warning-text)" };

                    return (
                      <tr
                        key={c.id}
                        className="hover:bg-slate-50 transition-colors"
                        style={{ borderTop: "1px solid var(--vh-surface-muted)" }}
                      >
                        <td className="px-6 py-3.5 font-medium" style={{ color: "var(--vh-navy)" }}>
                          <div>{c.store?.name || "Store"}</div>
                          <div className="text-xs font-normal" style={{ color: "var(--vh-slate)" }}>
                            /{c.store?.slug}
                          </div>
                        </td>
                        <td className="px-6 py-3.5 text-sm" style={{ color: "var(--vh-slate-dark)" }}>
                          {c.planName}
                        </td>
                        <td className="px-6 py-3.5 font-mono-tabular text-sm" style={{ color: "var(--vh-navy)" }}>
                          {formatMoney(c.finalBillMinor, c.currency)}
                        </td>
                        <td className="px-6 py-3.5 font-mono-tabular text-sm font-medium" style={{ color: "var(--vh-sage)" }}>
                          {formatMoney(c.commissionMinor, c.currency)} ({c.commissionRate}%)
                        </td>
                        <td className="px-6 py-3.5">
                          <span
                            className="inline-block px-2.5 py-0.5 rounded text-xs font-medium"
                            style={statusStyle}
                          >
                            {c.paymentStatus}
                          </span>
                        </td>
                        <td className="px-6 py-3.5 font-mono-tabular text-xs" style={{ color: "var(--vh-slate)" }}>
                          {c.billingPeriod || "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
