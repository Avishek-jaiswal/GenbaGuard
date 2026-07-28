"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Machine {
  id: string;
  type: string;
  age_months: number;
  latest_risk: string;
  latest_temp: number | null;
  latest_vibration: number | null;
  created_at: string;
}

interface Counts {
  total: number;
  at_risk: number;
  critical: number;
  healthy: number;
}

interface DashboardData {
  machines: Machine[];
  counts: Counts;
  unacknowledgedAlerts: number;
}

const riskColor: Record<string, string> = {
  Low: "var(--color-success)",
  Medium: "var(--color-warning)",
  High: "var(--color-danger)",
  Critical: "var(--color-danger)",
};

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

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
  }, [data]);

  const counts = data?.counts || { total: 0, at_risk: 0, critical: 0, healthy: 0 };
  const machines = data?.machines || [];

  return (
    <>
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="wordmark">
          Genba<span>Guard</span>
        </Link>
        <ul className="nav__links">
          <li><Link href="/assistant" className="nav__link">Assistant</Link></li>
          <li><Link href="/dashboard" className="nav__link active">Dashboard</Link></li>
          <li><Link href="/history" className="nav__link">History</Link></li>
          <li><Link href="/machines" className="nav__link">Machines</Link></li>
        </ul>
        <div className="nav__actions">
          <Link href="/assistant" className="btn btn--primary">Diagnose</Link>
        </div>
      </nav>

      <main className="container section" style={{ paddingTop: "clamp(1.5rem, 3vw, 2.5rem)" }}>
        <div className="reveal" style={{ marginBottom: "var(--space-2xl)" }}>
          <p className="mono-label" style={{ color: "var(--color-accent)", marginBottom: "var(--space-sm)" }}>
            Fleet Overview
          </p>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-3xl)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--color-ink)",
            margin: 0,
          }}>
            Dashboard
          </h1>
        </div>

        {loading && (
          <div className="card" style={{ textAlign: "center", padding: "var(--space-3xl)" }}>
            <p style={{ color: "var(--color-neutral)", fontSize: "var(--text-sm)" }}>Loading...</p>
          </div>
        )}

        {!loading && (
          <>
            <div className="reveal" style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "var(--space-md)",
              marginBottom: "var(--space-2xl)",
            }}>
              {[
                { label: "Total Machines", value: String(counts.total), accent: false },
                { label: "At Risk", value: String(counts.at_risk), accent: true },
                { label: "Critical", value: String(counts.critical), accent: true },
                { label: "Healthy", value: String(counts.healthy), accent: false },
              ].map((stat) => (
                <div key={stat.label} className="card" style={{ textAlign: "center", padding: "var(--space-lg)" }}>
                  <p className="tnum" style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-2xl)",
                    fontWeight: 600,
                    color: stat.accent ? "var(--color-danger)" : "var(--color-ink)",
                    margin: 0,
                    marginBottom: "var(--space-3xs)",
                  }}>
                    {stat.value}
                  </p>
                  <p className="mono-label" style={{ color: "var(--color-neutral)", margin: 0 }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {data && data.unacknowledgedAlerts > 0 && (
              <div className="reveal" style={{
                padding: "var(--space-md) var(--space-lg)",
                background: "oklch(55% 0.18 25 / 0.08)",
                border: "1px solid oklch(55% 0.18 25 / 0.2)",
                borderRadius: "var(--radius-sm)",
                marginBottom: "var(--space-xl)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "var(--space-md)",
              }}>
                <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-danger)" }}>
                  <strong>{data.unacknowledgedAlerts}</strong> unacknowledged alert{data.unacknowledgedAlerts > 1 ? "s" : ""}
                </p>
                <Link href="/history" className="btn btn--outline" style={{ fontSize: "var(--text-xs)" }}>
                  Review alerts
                </Link>
              </div>
            )}

            <div className="card reveal" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{
                padding: "var(--space-md) var(--space-lg)",
                borderBottom: "1px solid var(--color-rule)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
                <p className="mono-label" style={{ margin: 0, color: "var(--color-muted)" }}>Machine Health</p>
                <Link href="/machines" className="btn btn--ghost" style={{ fontSize: "var(--text-xs)" }}>
                  View all
                </Link>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "var(--text-sm)" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--color-rule)" }}>
                      {["Machine", "Type", "Risk", "Temp", "Vibration"].map((h) => (
                        <th key={h} className="mono-label" style={{
                          padding: "var(--space-sm) var(--space-md)",
                          textAlign: "left",
                          color: "var(--color-neutral)",
                          fontSize: "var(--text-xs)",
                        }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {machines.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ padding: "var(--space-xl)", textAlign: "center", color: "var(--color-neutral)", fontSize: "var(--text-sm)" }}>
                          No machines registered yet. Run a diagnosis to add your first machine.
                        </td>
                      </tr>
                    )}
                    {machines.map((m) => (
                      <tr key={m.id} style={{ borderBottom: "1px solid var(--color-rule)" }} className="dash-row">
                        <td style={{ padding: "var(--space-sm) var(--space-md)", fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--color-ink)" }}>
                          {m.id}
                        </td>
                        <td style={{ padding: "var(--space-sm) var(--space-md)", color: "var(--color-muted)" }}>
                          {m.type}
                        </td>
                        <td style={{ padding: "var(--space-sm) var(--space-md)" }}>
                          {m.latest_risk ? (
                            <span style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "var(--space-2xs)",
                              fontFamily: "var(--font-mono)",
                              fontSize: "var(--text-xs)",
                              fontWeight: 500,
                              textTransform: "uppercase",
                              letterSpacing: "0.06em",
                              color: riskColor[m.latest_risk] || "var(--color-neutral)",
                            }}>
                              <span style={{ width: 6, height: 6, borderRadius: "50%", background: riskColor[m.latest_risk] || "var(--color-neutral)" }} />
                              {m.latest_risk}
                            </span>
                          ) : (
                            <span style={{ color: "var(--color-neutral)", fontSize: "var(--text-xs)" }}>—</span>
                          )}
                        </td>
                        <td className="tnum" style={{ padding: "var(--space-sm) var(--space-md)", color: "var(--color-muted)" }}>
                          {m.latest_temp ? `${m.latest_temp}°` : "—"}
                        </td>
                        <td className="tnum" style={{ padding: "var(--space-sm) var(--space-md)", color: "var(--color-muted)" }}>
                          {m.latest_vibration ?? "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "var(--space-2xl)" }}>
              <Link href="/assistant" className="btn btn--primary" style={{ padding: "0.75rem 2rem", fontSize: "var(--text-base)" }}>
                Diagnose a machine
              </Link>
            </div>
          </>
        )}
      </main>

      <footer className="container foot-line">
        <p className="foot-line__copy">&copy; {new Date().getFullYear()} GenbaGuard AI</p>
        <ul className="foot-line__links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/assistant">Assistant</Link></li>
          <li><Link href="/history">History</Link></li>
        </ul>
      </footer>

      <style>{`
        .dash-row:hover { background: var(--color-paper-2); }
        @media (pointer: coarse) {
          .dash-row td { padding: var(--space-md) var(--space-sm) !important; }
        }
      `}</style>
    </>
  );
}
