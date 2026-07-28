"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

type MachineType = "CNC" | "Injection Molding" | "Conveyor" | "Press" | "Robot" | "Pump";
type RiskLevel = "Low" | "Medium" | "High" | "Critical";
type Confidence = "Low" | "Medium" | "High";

interface Diagnosis {
  machineId: string;
  riskLevel: RiskLevel;
  likelyCause: string;
  recommendedAction: string;
  urgencyWindow: string;
  confidence: Confidence;
}

interface FormData {
  machineId: string;
  machineType: MachineType;
  machineAge: string;
  operatingHours: string;
  productionLoad: string;
  temperature: string;
  vibration: string;
  pressure: string;
  lastMaintenance: string;
  notes: string;
}

const initialForm: FormData = {
  machineId: "",
  machineType: "CNC",
  machineAge: "",
  operatingHours: "",
  productionLoad: "",
  temperature: "",
  vibration: "",
  pressure: "",
  lastMaintenance: "",
  notes: "",
};

export default function AssistantPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
  }, []);

  const updateField = useCallback(
    (field: keyof FormData) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
      },
    []
  );



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setDiagnosis(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to get diagnosis");
      }

      const data: Diagnosis = await res.json();
      setDiagnosis(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const riskBadge = (level: RiskLevel) => {
    const map: Record<RiskLevel, string> = {
      Low: "badge--low",
      Medium: "badge--medium",
      High: "badge--high",
      Critical: "badge--critical",
    };
    return `badge ${map[level]}`;
  };

  return (
    <>
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="wordmark">
          Genba<span>Guard</span>
        </Link>
        <ul className="nav__links">
          <li><Link href="/assistant" className="nav__link active">Assistant</Link></li>
          <li><Link href="/dashboard" className="nav__link">Dashboard</Link></li>
          <li><Link href="/history" className="nav__link">History</Link></li>
          <li><Link href="/machines" className="nav__link">Machines</Link></li>
        </ul>
        <div className="nav__actions">
          <Link href="/" className="btn btn--ghost">Home</Link>
        </div>
      </nav>

      <main className="container section" style={{ paddingTop: "clamp(1.5rem, 3vw, 2.5rem)" }}>
        <div className="reveal" style={{ maxWidth: "720px", marginBottom: "var(--space-2xl)" }}>
          <p className="mono-label" style={{ color: "var(--color-accent)", marginBottom: "var(--space-sm)" }}>
            AI Maintenance Assistant
          </p>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-3xl)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--color-ink)",
            margin: 0,
            lineHeight: 1.15,
          }}>
            Diagnose a machine
          </h1>
          <p style={{
            fontSize: "var(--text-md)",
            color: "var(--color-muted)",
            maxWidth: "50ch",
            marginTop: "var(--space-md)",
            lineHeight: 1.65,
          }}>
            Enter the machine&rsquo;s current parameters. GenbaGuard will cross-reference them against safe ranges and return a structured diagnosis.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
          gap: "var(--space-2xl)",
          alignItems: "start",
        }} className="assistant-layout">
          {/* Form */}
          <form onSubmit={handleSubmit} className="card reveal" style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-md)" }}>
              <div>
                <label className="form-label">Machine ID</label>
                <input
                  className="form-input"
                  required
                  placeholder="e.g. CNC-04"
                  value={form.machineId}
                  onChange={updateField("machineId")}
                />
              </div>
              <div>
                <label className="form-label">Machine Type</label>
                <select
                  className="form-select"
                  value={form.machineType}
                  onChange={updateField("machineType")}
                >
                  <option value="CNC">CNC</option>
                  <option value="Injection Molding">Injection Molding</option>
                  <option value="Conveyor">Conveyor</option>
                  <option value="Press">Press</option>
                  <option value="Robot">Robot</option>
                  <option value="Pump">Pump</option>
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-md)" }}>
              <div>
                <label className="form-label">Machine Age (months)</label>
                <input
                  className="form-input"
                  type="number"
                  required
                  min="0"
                  placeholder="e.g. 48"
                  value={form.machineAge}
                  onChange={updateField("machineAge")}
                />
              </div>
              <div>
                <label className="form-label">Operating Hours</label>
                <input
                  className="form-input"
                  type="number"
                  required
                  min="0"
                  placeholder="e.g. 12500"
                  value={form.operatingHours}
                  onChange={updateField("operatingHours")}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-md)" }}>
              <div>
                <label className="form-label">Production Load (%)</label>
                <input
                  className="form-input"
                  type="number"
                  required
                  min="0"
                  max="100"
                  placeholder="e.g. 85"
                  value={form.productionLoad}
                  onChange={updateField("productionLoad")}
                />
              </div>
              <div>
                <label className="form-label">Temperature (&deg;C)</label>
                <input
                  className="form-input"
                  type="number"
                  required
                  step="0.1"
                  placeholder="e.g. 68.5"
                  value={form.temperature}
                  onChange={updateField("temperature")}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-md)" }}>
              <div>
                <label className="form-label">Vibration (mm/s)</label>
                <input
                  className="form-input"
                  type="number"
                  required
                  step="0.01"
                  placeholder="e.g. 4.2"
                  value={form.vibration}
                  onChange={updateField("vibration")}
                />
              </div>
              <div>
                <label className="form-label">Pressure (bar)</label>
                <input
                  className="form-input"
                  type="number"
                  step="0.1"
                  placeholder="Optional"
                  value={form.pressure}
                  onChange={updateField("pressure")}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-md)" }}>
              <div>
                <label className="form-label">Last Maintenance</label>
                <input
                  className="form-input"
                  type="date"
                  value={form.lastMaintenance}
                  onChange={updateField("lastMaintenance")}
                />
              </div>
              <div />
            </div>

            <div>
              <label className="form-label">Operator Notes</label>
              <textarea
                className="form-input"
                rows={3}
                placeholder="Unusual sounds, smells, vibrations, etc."
                value={form.notes}
                onChange={updateField("notes")}
                style={{ resize: "vertical", fontFamily: "var(--font-body)" }}
              />
            </div>

            <button
              type="submit"
              className="btn btn--primary"
              disabled={loading}
              style={{ padding: "0.75rem 1.75rem", fontSize: "var(--text-base)", alignSelf: "flex-start" }}
            >
              {loading ? "Analyzing..." : "Analyze"}
            </button>

            {error && (
              <p style={{ color: "var(--color-danger)", fontSize: "var(--text-sm)", margin: 0 }}>
                {error}
              </p>
            )}
          </form>

          {/* Diagnosis output */}
          <div>
            {loading && (
              <div className="card" style={{ textAlign: "center", padding: "var(--space-2xl)" }}>
                <p className="mono-label" style={{ color: "var(--color-accent)", marginBottom: "var(--space-sm)" }}>
                  Analyzing parameters
                </p>
                <p style={{ color: "var(--color-neutral)", fontSize: "var(--text-sm)" }}>
                  Cross-referencing against safe ranges for {form.machineType || "selected machine"}...
                </p>
              </div>
            )}

            {diagnosis && (
              <div className="reveal is-in" style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
                <div className="card--graphite" style={{ padding: "var(--space-lg)", borderRadius: "var(--radius-md)" }}>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "var(--space-md)",
                    paddingBottom: "var(--space-sm)",
                    borderBottom: "1px solid var(--color-graphite-rule)",
                  }}>
                    <span className="mono-label" style={{ color: "var(--color-accent)" }}>Diagnosis</span>
                    <span className={riskBadge(diagnosis.riskLevel)}>{diagnosis.riskLevel}</span>
                  </div>

                  <dl style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)", margin: 0 }}>
                    <div>
                      <dt className="mono-label" style={{ color: "oklch(72% 0.006 260)", marginBottom: "var(--space-3xs)" }}>Machine</dt>
                      <dd style={{ margin: 0, color: "oklch(94% 0.006 260)", fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)" }}>
                        {diagnosis.machineId}
                      </dd>
                    </div>
                    <div>
                      <dt className="mono-label" style={{ color: "oklch(72% 0.006 260)", marginBottom: "var(--space-3xs)" }}>Likely Cause</dt>
                      <dd style={{ margin: 0, color: "oklch(94% 0.006 260)", fontSize: "var(--text-sm)", lineHeight: 1.6 }}>
                        {diagnosis.likelyCause}
                      </dd>
                    </div>
                    <div>
                      <dt className="mono-label" style={{ color: "oklch(72% 0.006 260)", marginBottom: "var(--space-3xs)" }}>Recommended Action</dt>
                      <dd style={{ margin: 0, color: "oklch(88% 0.15 150)", fontSize: "var(--text-sm)", lineHeight: 1.6 }}>
                        {diagnosis.recommendedAction}
                      </dd>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-md)" }}>
                      <div>
                        <dt className="mono-label" style={{ color: "oklch(72% 0.006 260)", marginBottom: "var(--space-3xs)" }}>Urgency Window</dt>
                        <dd style={{ margin: 0, color: "oklch(94% 0.006 260)", fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)" }}>
                          {diagnosis.urgencyWindow}
                        </dd>
                      </div>
                      <div>
                        <dt className="mono-label" style={{ color: "oklch(72% 0.006 260)", marginBottom: "var(--space-3xs)" }}>Confidence</dt>
                        <dd style={{ margin: 0, color: "oklch(94% 0.006 260)", fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)" }}>
                          {diagnosis.confidence}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <button
                  className="btn btn--outline"
                  onClick={() => { setDiagnosis(null); setForm(initialForm); }}
                  style={{ alignSelf: "flex-start" }}
                >
                  New diagnosis
                </button>
              </div>
            )}

            {!diagnosis && !loading && (
              <div className="card" style={{ textAlign: "center", padding: "var(--space-2xl)" }}>
                <p className="mono-label" style={{ color: "var(--color-neutral)", marginBottom: "var(--space-sm)" }}>
                  Awaiting input
                </p>
                <p style={{ color: "var(--color-neutral)", fontSize: "var(--text-sm)", maxWidth: "40ch", margin: "0 auto", lineHeight: 1.6 }}>
                  Fill in the machine parameters on the left and click &ldquo;Analyze&rdquo; to receive a structured predictive maintenance diagnosis.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="container foot-line">
        <p className="foot-line__copy">
          &copy; {new Date().getFullYear()} GenbaGuard AI
        </p>
        <ul className="foot-line__links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/dashboard">Dashboard</Link></li>
          <li><Link href="/history">History</Link></li>
        </ul>
      </footer>

      <style>{`
        @media (max-width: 60rem) {
          .assistant-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
