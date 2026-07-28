"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface MachineRecord {
  id: string;
  type: string;
  age_months: number;
  latest_risk: string;
  created_at: string;
}

const riskBadge: Record<string, string> = {
  Low: "badge--low",
  Medium: "badge--medium",
  High: "badge--high",
  Critical: "badge--critical",
};

export default function MachinesPage() {
  const [machines, setMachines] = useState<MachineRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/machines")
      .then((r) => r.json())
      .then((data) => setMachines(Array.isArray(data) ? data : []))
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
  }, [machines]);

  return (
    <>
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="wordmark">
          Genba<span>Guard</span>
        </Link>
        <ul className="nav__links">
          <li><Link href="/assistant" className="nav__link">Assistant</Link></li>
          <li><Link href="/dashboard" className="nav__link">Dashboard</Link></li>
          <li><Link href="/history" className="nav__link">History</Link></li>
          <li><Link href="/machines" className="nav__link active">Machines</Link></li>
        </ul>
        <div className="nav__actions">
          <Link href="/assistant" className="btn btn--primary">Diagnose</Link>
        </div>
      </nav>

      <main className="container section" style={{ paddingTop: "clamp(1.5rem, 3vw, 2.5rem)" }}>
        <div className="reveal" style={{ marginBottom: "var(--space-2xl)" }}>
          <p className="mono-label" style={{ color: "var(--color-accent)", marginBottom: "var(--space-sm)" }}>
            Equipment Registry
          </p>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-3xl)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--color-ink)",
            margin: 0,
          }}>
            Machine Profiles
          </h1>
          <p style={{
            fontSize: "var(--text-md)",
            color: "var(--color-muted)",
            maxWidth: "50ch",
            marginTop: "var(--space-md)",
            lineHeight: 1.65,
          }}>
            Persistent machine metadata. Profiles are created automatically when you run a diagnosis and improve prediction accuracy over time.
          </p>
        </div>

        {loading && (
          <div className="card" style={{ textAlign: "center", padding: "var(--space-3xl)" }}>
            <p style={{ color: "var(--color-neutral)", fontSize: "var(--text-sm)" }}>Loading...</p>
          </div>
        )}

        {!loading && (
          <div className="reveal" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "var(--space-md)",
          }}>
            {machines.length === 0 && (
              <div className="card" style={{ textAlign: "center", padding: "var(--space-2xl)", gridColumn: "1 / -1" }}>
                <p className="mono-label" style={{ color: "var(--color-neutral)", marginBottom: "var(--space-xs)" }}>
                  No machines
                </p>
                <p style={{ color: "var(--color-neutral)", fontSize: "var(--text-sm)", marginBottom: "var(--space-md)" }}>
                  No machines registered yet. Run a diagnosis to automatically register a machine.
                </p>
                <Link href="/assistant" className="btn btn--primary">
                  Diagnose a machine
                </Link>
              </div>
            )}
            {machines.map((m) => (
              <div key={m.id} className="card" style={{ padding: "var(--space-lg)" }}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "var(--space-md)",
                }}>
                  <div>
                    <p style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-lg)",
                      fontWeight: 600,
                      color: "var(--color-ink)",
                      margin: 0,
                      letterSpacing: "-0.02em",
                    }}>
                      {m.id}
                    </p>
                    <p style={{
                      fontSize: "var(--text-sm)",
                      color: "var(--color-muted)",
                      margin: "var(--space-3xs) 0 0",
                    }}>
                      {m.type}
                    </p>
                  </div>
                  {m.latest_risk && (
                    <span className={`badge ${riskBadge[m.latest_risk] || "badge--low"}`}>
                      {m.latest_risk}
                    </span>
                  )}
                </div>

                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "var(--space-sm)",
                }}>
                  {[
                    { label: "Age", value: `${m.age_months} months` },
                    { label: "Registered", value: new Date(m.created_at).toLocaleDateString() },
                  ].map((s) => (
                    <div key={s.label}>
                      <p className="mono-label" style={{ color: "var(--color-neutral)", marginBottom: "var(--space-3xs)", fontSize: "var(--text-xs)" }}>
                        {s.label}
                      </p>
                      <p style={{
                        fontSize: "var(--text-sm)",
                        color: "var(--color-ink)",
                        margin: 0,
                        fontFamily: "var(--font-mono)",
                      }}>
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: "var(--space-md)", paddingTop: "var(--space-sm)", borderTop: "1px solid var(--color-rule)" }}>
                  <Link
                    href="/assistant"
                    className="btn btn--outline"
                    style={{ fontSize: "var(--text-xs)", padding: "0.375rem 0.75rem" }}
                  >
                    Diagnose this machine
                  </Link>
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
          <li><Link href="/history">History</Link></li>
        </ul>
      </footer>
    </>
  );
}
