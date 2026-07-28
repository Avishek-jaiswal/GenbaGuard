"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

interface Analysis {
  id: number;
  machine_id: string;
  machine_type: string;
  risk_level: string;
  likely_cause: string;
  recommended_action: string;
  urgency_window: string;
  confidence: string;
  temperature: number | null;
  vibration: number | null;
  created_at: string;
  has_alert: number;
}

const riskBadge: Record<string, string> = {
  Low: "badge--low",
  Medium: "badge--medium",
  High: "badge--high",
  Critical: "badge--critical",
};

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ machineId: "", riskLevel: "", dateFrom: "" });

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.machineId) params.set("machineId", filters.machineId);
    if (filters.riskLevel) params.set("riskLevel", filters.riskLevel);
    if (filters.dateFrom) params.set("dateFrom", filters.dateFrom);

    try {
      const res = await fetch(`/api/history?${params}`);
      const data = await res.json();
      setAnalyses(Array.isArray(data) ? data : []);
    } catch {
      setAnalyses([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  useEffect(() => {
    document.querySelectorAll(".reveal").forEach((el) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    });
  }, [analyses]);

  return (
    <>
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="wordmark">
          Genba<span>Guard</span>
        </Link>
        <ul className="nav__links">
          <li><Link href="/assistant" className="nav__link">Assistant</Link></li>
          <li><Link href="/dashboard" className="nav__link">Dashboard</Link></li>
          <li><Link href="/history" className="nav__link active">History</Link></li>
          <li><Link href="/machines" className="nav__link">Machines</Link></li>
        </ul>
        <div className="nav__actions">
          <Link href="/assistant" className="btn btn--primary">Diagnose</Link>
        </div>
      </nav>

      <main className="container section" style={{ paddingTop: "clamp(1.5rem, 3vw, 2.5rem)" }}>
        <div className="reveal" style={{ marginBottom: "var(--space-2xl)" }}>
          <p className="mono-label" style={{ color: "var(--color-accent)", marginBottom: "var(--space-sm)" }}>
            Audit Trail
          </p>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-3xl)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--color-ink)",
            margin: 0,
          }}>
            Analysis History
          </h1>
          <p style={{
            fontSize: "var(--text-md)",
            color: "var(--color-muted)",
            maxWidth: "50ch",
            marginTop: "var(--space-md)",
            lineHeight: 1.65,
          }}>
            Every reading and AI response is logged, timestamped, and searchable.
          </p>
        </div>

        <div className="reveal" style={{
          display: "flex",
          gap: "var(--space-md)",
          marginBottom: "var(--space-xl)",
          flexWrap: "wrap",
          alignItems: "end",
        }}>
          <div>
            <label className="form-label">Machine ID</label>
            <input
              className="form-input"
              placeholder="e.g. CNC-04"
              value={filters.machineId}
              onChange={(e) => setFilters((f) => ({ ...f, machineId: e.target.value }))}
              style={{ maxWidth: "200px" }}
            />
          </div>
          <div>
            <label className="form-label">Risk Level</label>
            <select
              className="form-select"
              value={filters.riskLevel}
              onChange={(e) => setFilters((f) => ({ ...f, riskLevel: e.target.value }))}
              style={{ maxWidth: "160px" }}
            >
              <option value="">All</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
          <div>
            <label className="form-label">From Date</label>
            <input
              className="form-input"
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilters((f) => ({ ...f, dateFrom: e.target.value }))}
              style={{ maxWidth: "160px" }}
            />
          </div>
          <button className="btn btn--outline" onClick={fetchHistory} style={{ marginBottom: 1 }}>
            Search
          </button>
        </div>

        {loading && (
          <div className="card" style={{ textAlign: "center", padding: "var(--space-3xl)" }}>
            <p style={{ color: "var(--color-neutral)", fontSize: "var(--text-sm)" }}>Loading...</p>
          </div>
        )}

        {!loading && (
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
            {analyses.length === 0 && (
              <div className="card" style={{ textAlign: "center", padding: "var(--space-2xl)" }}>
                <p className="mono-label" style={{ color: "var(--color-neutral)", marginBottom: "var(--space-xs)" }}>
                  No results
                </p>
                <p style={{ color: "var(--color-neutral)", fontSize: "var(--text-sm)" }}>
                  {filters.machineId || filters.riskLevel || filters.dateFrom
                    ? "No analyses match your filters. Try a broader search."
                    : "No analyses recorded yet. Run a diagnosis to get started."}
                </p>
              </div>
            )}
            {analyses.map((entry) => (
              <div
                key={entry.id}
                className="card"
                style={{
                  display: "grid",
                  gridTemplateColumns: "auto 1fr auto",
                  gap: "var(--space-md)",
                  alignItems: "start",
                  padding: "var(--space-md) var(--space-lg)",
                }}
              >
                <div>
                  <p className="mono-label" style={{ color: "var(--color-neutral)", marginBottom: "var(--space-3xs)", fontSize: "var(--text-xs)" }}>
                    {entry.has_alert ? "ALERT" : `#${entry.id}`}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-sm)",
                    fontWeight: 500,
                    color: "var(--color-ink)",
                    margin: 0,
                  }}>
                    {entry.machine_id}
                  </p>
                </div>
                <div>
                  <p style={{
                    fontSize: "var(--text-sm)",
                    color: "var(--color-ink)",
                    margin: 0,
                    marginBottom: "var(--space-3xs)",
                    lineHeight: 1.5,
                  }}>
                    {entry.likely_cause}
                  </p>
                  <p style={{
                    fontSize: "var(--text-xs)",
                    color: "var(--color-neutral)",
                    margin: 0,
                    fontFamily: "var(--font-mono)",
                  }}>
                    {new Date(entry.created_at).toLocaleDateString()} &middot; confidence: {entry.confidence}
                    {entry.temperature && ` · ${entry.temperature}°C`}
                    {entry.vibration && ` · ${entry.vibration} mm/s`}
                  </p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2xs)", alignItems: "end" }}>
                  <span className={`badge ${riskBadge[entry.risk_level] || "badge--low"}`}>
                    {entry.risk_level}
                  </span>
                  {entry.has_alert ? (
                    <span style={{ fontSize: "var(--text-xs)", color: "var(--color-danger)" }}>ALERT</span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="container foot-line">
        <p className="foot-line__copy">&copy; {new Date().getFullYear()} GenbaGuard AI</p>
        <ul className="foot-line__links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/assistant">Assistant</Link></li>
          <li><Link href="/dashboard">Dashboard</Link></li>
        </ul>
      </footer>
    </>
  );
}
