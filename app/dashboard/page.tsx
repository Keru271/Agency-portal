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
const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL || "https://cms-wendr.netlify.app";

const formatPlanLabel = (plan?: string | null) => {
  if (!plan) return "FREE";
  const upper = plan.toUpperCase();
  return upper === "STARTER" || upper === "FREE" ? "FREE" : plan;
};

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
  const [billing, setBilling] = useState<any>(null);
  const [payingAll, setPayingAll] = useState(false);
  const [handoffStore, setHandoffStore] = useState<any>(null);
  const [clientEmail, setClientEmail] = useState("");
  const [clientName, setClientName] = useState("");
  const [keepAgencyAccess, setKeepAgencyAccess] = useState(true);
  const [handoffLoading, setHandoffLoading] = useState(false);
  const [handoffError, setHandoffError] = useState("");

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

      const billingRes = await fetch(`${API_URL}/api/agency/billing`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (billingRes.ok) {
        setBilling(await billingRes.json());
      }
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

  const handleOpenStoreCms = async (storeId: string) => {
    const token = localStorage.getItem("miordr_agency_token");
    if (!token || !storeId) return;
    try {
      const res = await fetch(`${API_URL}/api/agency/stores/${storeId}/access`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const json = await res.json();
        window.open(json.cmsUrl || `${CMS_URL}/?storeId=${storeId}`, "_blank", "noopener,noreferrer");
        return;
      }
    } catch (err) {
      console.error(err);
    }
    window.open(`${CMS_URL}/?storeId=${storeId}`, "_blank", "noopener,noreferrer");
  };

  const handlePayAllPending = async () => {
    const token = localStorage.getItem("miordr_agency_token");
    if (!token) return;
    setPayingAll(true);
    try {
      const res = await fetch(`${API_URL}/api/agency/billing/pay-all`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({}),
      });
      if (res.ok) {
        await fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPayingAll(false);
    }
  };

  const handleHandoffSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!handoffStore) return;
    const token = localStorage.getItem("miordr_agency_token");
    if (!token) return;
    setHandoffLoading(true);
    setHandoffError("");
    try {
      const res = await fetch(`${API_URL}/api/agency/stores/${handoffStore.id}/handoff`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          clientEmail,
          clientName,
          keepAgencyAccess,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setHandoffError(json.error || "Handoff failed");
        return;
      }
      setHandoffStore(null);
      setClientEmail("");
      setClientName("");
      await fetchDashboard();
    } catch (err: any) {
      setHandoffError(err.message || "Handoff failed");
    } finally {
      setHandoffLoading(false);
    }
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

  const { agency, stats, commissions, stores = [] } = data;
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
            {stores.length > 0 && (
              <select
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) {
                    handleOpenStoreCms(e.target.value);
                    e.target.value = "";
                  }
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: "var(--vh-bg)",
                  border: "1px solid var(--vh-border)",
                  color: "var(--vh-navy)",
                }}
              >
                <option value="" disabled>
                  Switch to client store ({stores.length})
                </option>
                {stores.map((s: any) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({formatPlanLabel(s.plan)})
                  </option>
                ))}
              </select>
            )}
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
              <span>Total billed</span>
              <IndianRupee className="w-4 h-4" style={{ color: "var(--vh-navy)" }} />
            </div>
            <div className="text-2xl font-bold font-mono-tabular" style={{ color: "var(--vh-navy)" }}>
              {formatMoney(stats.totalBilledMinor)}
            </div>
            <p className="text-xs" style={{ color: "var(--vh-slate)" }}>
              Converted to INR (1 USD = ₹{stats.usdToInrRate || 85})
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
              Applied to total billed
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
              <Clock className="w-4 h-4" style={{ color: "var(--vh-sage)" }} />
            </div>
            <div className="text-2xl font-bold font-mono-tabular" style={{ color: "var(--vh-navy)" }}>
              {formatMoney(stats.totalCommissionEarnedMinor)}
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
              Paste your agency key <strong className="font-mono-tabular">{agency.agencyKey}</strong> when creating a client store. Your commission is calculated directly on each store&apos;s billed plan amount.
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

        {/* Client Stores & Billing Table */}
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
            <h2 className="text-base font-semibold">Client stores billing</h2>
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
                    <th className="px-6 py-3">Billed amount</th>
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
                          {formatPlanLabel(c.store?.plan || c.planName)}
                        </td>
                        <td className="px-6 py-3.5 font-mono-tabular text-sm" style={{ color: "var(--vh-navy)" }}>
                          <div>{formatMoney(c.finalBillMinor, c.currency)}</div>
                          {c.currency && c.currency !== "INR" && c.finalBillInrMinor > 0 && (
                            <div className="text-xs font-normal" style={{ color: "var(--vh-slate)" }}>
                              ≈ {formatMoney(c.finalBillInrMinor, "INR")}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-3.5 font-mono-tabular text-sm font-medium" style={{ color: "var(--vh-sage)" }}>
                          <div>{formatMoney(c.commissionMinor, c.currency)} ({c.commissionRate}%)</div>
                          {c.currency && c.currency !== "INR" && c.commissionInrMinor > 0 && (
                            <div className="text-xs font-normal" style={{ color: "var(--vh-slate)" }}>
                              ≈ {formatMoney(c.commissionInrMinor, "INR")}
                            </div>
                          )}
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

        {/* Client Stores: Multi-Store Switcher & Handoff */}
        <section
          className="rounded-xl overflow-hidden"
          style={{
            backgroundColor: "var(--vh-surface)",
            border: "1px solid var(--vh-border)",
          }}
        >
          <div
            className="px-6 py-4 flex items-center justify-between gap-4 flex-wrap"
            style={{ borderBottom: "1px solid var(--vh-border)" }}
          >
            <div>
              <h2 className="text-base font-semibold">Client stores &amp; handoff</h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--vh-slate)" }}>
                Jump into any client&apos;s CMS or transfer store ownership when ready
              </p>
            </div>
          </div>

          {stores.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm" style={{ color: "var(--vh-slate)" }}>
              No client stores linked yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr
                    className="text-xs font-medium"
                    style={{
                      backgroundColor: "var(--vh-bg)",
                      color: "var(--vh-slate)",
                      borderBottom: "1px solid var(--vh-border)",
                    }}
                  >
                    <th className="px-6 py-3">Store</th>
                    <th className="px-6 py-3">Plan</th>
                    <th className="px-6 py-3">Contact Email</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.map((s: any) => (
                    <tr
                      key={s.id}
                      style={{ borderBottom: "1px solid var(--vh-border)" }}
                    >
                      <td className="px-6 py-3.5">
                        <div className="font-medium">{s.name}</div>
                        <div className="text-xs" style={{ color: "var(--vh-slate)" }}>
                          {s.slug}
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700">
                          {formatPlanLabel(s.plan)}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-xs" style={{ color: "var(--vh-slate)" }}>
                        {s.contactEmail || "-"}
                      </td>
                      <td className="px-6 py-3.5 text-xs font-medium">
                        {s.status || "ACTIVE"}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => handleOpenStoreCms(s.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer"
                            style={{
                              backgroundColor: "var(--vh-navy)",
                              color: "#fff",
                            }}
                          >
                            Open CMS
                            <ExternalLink className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => {
                              setHandoffStore(s);
                              setClientEmail(s.contactEmail || "");
                              setClientName("");
                              setKeepAgencyAccess(true);
                              setHandoffError("");
                            }}
                            className="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer"
                            style={{
                              backgroundColor: "var(--vh-bg)",
                              border: "1px solid var(--vh-border)",
                              color: "var(--vh-navy)",
                            }}
                          >
                            Handoff
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Consolidated Agency Billing */}
        {billing && (
          <section
            className="rounded-xl overflow-hidden"
            style={{
              backgroundColor: "var(--vh-surface)",
              border: "1px solid var(--vh-border)",
            }}
          >
            <div
              className="px-6 py-4 flex items-center justify-between gap-4 flex-wrap"
              style={{ borderBottom: "1px solid var(--vh-border)" }}
            >
              <div>
                <h2 className="text-base font-semibold">Consolidated agency billing</h2>
                <p className="text-xs mt-0.5" style={{ color: "var(--vh-slate)" }}>
                  Combined billing across all client stores in INR (1 USD = ₹{billing.summary?.usdToInrRate || 85})
                </p>
              </div>
              {billing.summary?.pendingCount > 0 && (
                <button
                  onClick={handlePayAllPending}
                  disabled={payingAll}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer disabled:opacity-60"
                  style={{
                    backgroundColor: "var(--vh-navy)",
                    color: "#fff",
                  }}
                >
                  {payingAll
                    ? "Processing..."
                    : `Pay all pending (${formatMoney(billing.summary.outstandingMinor)})`}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6">
              <div
                className="p-4 rounded-lg"
                style={{ backgroundColor: "var(--vh-bg)", border: "1px solid var(--vh-border)" }}
              >
                <div className="text-xs" style={{ color: "var(--vh-slate)" }}>
                  Total Billed
                </div>
                <div className="text-lg font-semibold mt-1 font-mono-tabular">
                  {formatMoney(billing.summary?.totalBilledMinor || 0)}
                </div>
              </div>
              <div
                className="p-4 rounded-lg"
                style={{ backgroundColor: "var(--vh-bg)", border: "1px solid var(--vh-border)" }}
              >
                <div className="text-xs" style={{ color: "var(--vh-slate)" }}>
                  Paid
                </div>
                <div className="text-lg font-semibold mt-1 font-mono-tabular" style={{ color: "var(--vh-sage)" }}>
                  {formatMoney(billing.summary?.paidMinor || 0)}
                </div>
              </div>
              <div
                className="p-4 rounded-lg"
                style={{ backgroundColor: "var(--vh-bg)", border: "1px solid var(--vh-border)" }}
              >
                <div className="text-xs" style={{ color: "var(--vh-slate)" }}>
                  Outstanding ({billing.summary?.pendingCount || 0})
                </div>
                <div className="text-lg font-semibold mt-1 font-mono-tabular" style={{ color: "var(--vh-amber)" }}>
                  {formatMoney(billing.summary?.outstandingMinor || 0)}
                </div>
              </div>
            </div>

            {billing.periods?.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr
                      className="text-xs font-medium"
                      style={{
                        backgroundColor: "var(--vh-bg)",
                        color: "var(--vh-slate)",
                        borderTop: "1px solid var(--vh-border)",
                        borderBottom: "1px solid var(--vh-border)",
                      }}
                    >
                      <th className="px-6 py-3">Billing Period</th>
                      <th className="px-6 py-3">Stores</th>
                      <th className="px-6 py-3">Total Billed</th>
                      <th className="px-6 py-3">Paid</th>
                      <th className="px-6 py-3">Pending</th>
                      <th className="px-6 py-3">Commission</th>
                    </tr>
                  </thead>
                  <tbody>
                    {billing.periods.map((p: any) => (
                      <tr key={p.billingPeriod} style={{ borderBottom: "1px solid var(--vh-border)" }}>
                        <td className="px-6 py-3 font-mono-tabular text-xs font-medium">
                          {p.billingPeriod}
                        </td>
                        <td className="px-6 py-3 text-xs">{p.storeCount}</td>
                        <td className="px-6 py-3 font-mono-tabular text-xs">
                          {formatMoney(p.totalBilledMinor)}
                        </td>
                        <td className="px-6 py-3 font-mono-tabular text-xs" style={{ color: "var(--vh-sage)" }}>
                          {formatMoney(p.paidMinor)}
                        </td>
                        <td className="px-6 py-3 font-mono-tabular text-xs" style={{ color: "var(--vh-amber)" }}>
                          {formatMoney(p.pendingMinor)}
                        </td>
                        <td className="px-6 py-3 font-mono-tabular text-xs font-semibold">
                          {formatMoney(p.commissionMinor)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Client Handoff Modal */}
      {handoffStore && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            className="w-full max-w-md rounded-xl p-6 space-y-4"
            style={{
              backgroundColor: "var(--vh-surface)",
              border: "1px solid var(--vh-border)",
            }}
          >
            <div>
              <h3 className="text-base font-semibold">
                Handoff {handoffStore.name}
              </h3>
              <p className="text-xs mt-1" style={{ color: "var(--vh-slate)" }}>
                Transfer primary store contact &amp; ownership to your client.
              </p>
            </div>

            <form onSubmit={handleHandoffSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-medium mb-1">Client Email</label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="client@company.com"
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{
                    backgroundColor: "var(--vh-bg)",
                    border: "1px solid var(--vh-border)",
                  }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Client Name (optional)</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{
                    backgroundColor: "var(--vh-bg)",
                    border: "1px solid var(--vh-border)",
                  }}
                />
              </div>
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={keepAgencyAccess}
                  onChange={(e) => setKeepAgencyAccess(e.target.checked)}
                />
                Retain agency access for ongoing management
              </label>

              {handoffError && (
                <p className="text-xs text-red-600">{handoffError}</p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setHandoffStore(null)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: "var(--vh-bg)",
                    border: "1px solid var(--vh-border)",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={handoffLoading}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer disabled:opacity-60"
                  style={{
                    backgroundColor: "var(--vh-navy)",
                    color: "#fff",
                  }}
                >
                  {handoffLoading ? "Transferring..." : "Confirm Handoff"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
