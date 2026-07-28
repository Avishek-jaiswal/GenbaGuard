"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Bordered nav */}
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="wordmark">
          Genba<span>Guard</span>
        </Link>
        <ul className="nav__links">
          <li><Link href="/assistant" className="nav__link">Assistant</Link></li>
          <li><Link href="/dashboard" className="nav__link">Dashboard</Link></li>
          <li><Link href="/history" className="nav__link">History</Link></li>
          <li><Link href="/machines" className="nav__link">Machines</Link></li>
        </ul>
        <div className="nav__actions">
          <Link href="/assistant" className="btn btn--primary">
            Try the Assistant
          </Link>
        </div>
      </nav>

      <main>
        {/* Hero — Marquee */}
        <section className="section" ref={heroRef} style={{ paddingTop: "clamp(3rem, 8vw, 6rem)", paddingBottom: "clamp(3rem, 6vw, 5rem)" }}>
          <div className="container">
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
              gap: "var(--space-2xl)",
              alignItems: "center",
            }}>
              {/* Copy */}
              <div className="reveal">
                <p className="mono-label" style={{ marginBottom: "var(--space-md)", color: "var(--color-accent)" }}>
                  Predictive maintenance · industrial AI
                </p>
                <h1 className="tnum" style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 5vw + 0.5rem, 4.75rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.08,
                  color: "var(--color-ink)",
                  margin: 0,
                  maxWidth: "14ch",
                }}>
                  Predict failure before it breaks.
                </h1>
                <p style={{
                  fontSize: "var(--text-lg)",
                  color: "var(--color-muted)",
                  maxWidth: "55ch",
                  lineHeight: 1.65,
                  marginTop: "var(--space-lg)",
                  marginBottom: "var(--space-xl)",
                }}>
                  GenbaGuard is a virtual maintenance expert that reads machine parameters — temperature, vibration, pressure, run-hours — and tells engineers <em>what&rsquo;s about to fail and what to do about it</em> before it happens.
                </p>
                <div style={{ display: "flex", gap: "var(--space-md)", flexWrap: "wrap" }}>
                  <Link href="/assistant" className="btn btn--primary" style={{ padding: "0.75rem 1.75rem", fontSize: "var(--text-base)" }}>
                    Diagnose a machine
                  </Link>
                  <Link href="#how-it-works" className="btn btn--outline" style={{ padding: "0.75rem 1.75rem", fontSize: "var(--text-base)" }}>
                    How it works
                  </Link>
                </div>
              </div>

              {/* Product mockup */}
              <div className="reveal" style={{ position: "relative", justifySelf: "center", width: "100%", maxWidth: 460 }}>
                <div style={{
                  position: "absolute",
                  inset: "-12%",
                  background: "radial-gradient(circle at 65% 30%, oklch(58% 0.20 256 / 0.35), transparent 60%)",
                  filter: "blur(40px)",
                  zIndex: 0,
                }} aria-hidden="true" />

                <div className="hero-mock" style={{ position: "relative", zIndex: 1 }}>
                  <div className="card--graphite" style={{
                    borderRadius: "var(--radius-lg)",
                    overflow: "hidden",
                    padding: 0,
                    boxShadow: "0 30px 60px -20px oklch(24% 0.02 258 / 0.4)",
                  }}>
                    {/* browser chrome */}
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--space-xs)",
                      padding: "var(--space-sm) var(--space-md)",
                      borderBottom: "1px solid var(--color-graphite-rule)",
                    }}>
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "oklch(55% 0.18 25 / 0.6)" }} />
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "oklch(65% 0.14 80 / 0.6)" }} />
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "oklch(58% 0.15 150 / 0.6)" }} />
                      <span style={{
                        marginLeft: "auto",
                        fontFamily: "var(--font-mono)",
                        fontSize: "var(--text-xs)",
                        color: "oklch(60% 0.006 260)",
                      }}>
                        app.genbaguard.ai/dashboard
                      </span>
                    </div>

                    <div style={{ padding: "var(--space-lg)" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "var(--space-lg)" }}>
                        <p className="mono-label" style={{ color: "oklch(60% 0.006 260)", margin: 0 }}>
                          Fleet overview
                        </p>
                        <span style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          fontFamily: "var(--font-mono)",
                          fontSize: "var(--text-xs)",
                          color: "var(--color-success)",
                        }}>
                          <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--color-success)" }} />
                          Live
                        </span>
                      </div>

                      {/* stat row */}
                      <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "var(--space-md)",
                        paddingBottom: "var(--space-lg)",
                        marginBottom: "var(--space-lg)",
                        borderBottom: "1px solid var(--color-graphite-rule)",
                      }}>
                        {[
                          { label: "Machines", value: "24", color: "oklch(94% 0.006 260)" },
                          { label: "At risk", value: "4", color: "var(--color-warning)" },
                          { label: "Healthy", value: "20", color: "var(--color-success)" },
                        ].map((s) => (
                          <div key={s.label}>
                            <p className="mono-label" style={{ color: "oklch(60% 0.006 260)", marginBottom: 4 }}>{s.label}</p>
                            <p className="tnum" style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 600, color: s.color, margin: 0 }}>
                              {s.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* machine rows */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
                        {[
                          { id: "CNC-04", type: "CNC", risk: "High", trend: [8, 12, 10, 18, 22] },
                          { id: "PRESS-11", type: "Press", risk: "Low", trend: [6, 8, 6, 7, 6] },
                          { id: "CONV-02", type: "Conveyor", risk: "Medium", trend: [9, 11, 15, 13, 16] },
                        ].map((m) => (
                          <div key={m.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--space-sm)" }}>
                            <div>
                              <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", fontWeight: 500, color: "oklch(92% 0.006 260)" }}>
                                {m.id}
                              </p>
                              <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "oklch(60% 0.006 260)" }}>
                                {m.type}
                              </p>
                            </div>
                            <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 24 }} aria-hidden="true">
                              {m.trend.map((h, idx) => (
                                <span key={idx} style={{
                                  width: 4,
                                  height: h,
                                  borderRadius: 2,
                                  background: idx === m.trend.length - 1 && m.risk !== "Low"
                                    ? "var(--color-danger)"
                                    : "oklch(50% 0.01 258 / 0.5)",
                                }} />
                              ))}
                            </div>
                            <span className={`badge badge--${m.risk.toLowerCase()}`}>{m.risk}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* floating notification */}
                <div className="card" style={{
                  position: "absolute",
                  left: "-8%",
                  bottom: "-10%",
                  zIndex: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-sm)",
                  padding: "var(--space-sm) var(--space-md)",
                  minWidth: 200,
                  boxShadow: "0 16px 30px -12px oklch(24% 0.02 258 / 0.3)",
                }}>
                  <span style={{
                    width: 30,
                    height: 30,
                    flexShrink: 0,
                    borderRadius: "50%",
                    background: "oklch(58% 0.20 256 / 0.12)",
                    color: "var(--color-accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <div>
                    <p style={{ margin: 0, fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--color-ink)" }}>
                      Diagnosis ready
                    </p>
                    <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                      CNC-04 &middot; 2.1s
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logo wall — trust signals */}
        <section className="section--sm" style={{ borderTop: "1px solid var(--color-rule)", borderBottom: "1px solid var(--color-rule)" }}>
          <div className="container">
            <p className="mono-label" style={{ textAlign: "center", marginBottom: "var(--space-lg)" }}>
              Built for industrial environments
            </p>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "var(--space-xl)",
              alignItems: "center",
              justifyItems: "center",
              opacity: 0.5,
            }}>
              {["CNC", "Injection Molding", "Conveyor", "Press", "Robot", "Pump"].map((name) => (
                <div key={name} style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-sm)",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "var(--color-neutral)",
                }}>
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — 3 steps */}
        <section className="section" id="how-it-works">
          <div className="container">
            <div className="section-head reveal">
              <p className="section-head__eyebrow">Workflow</p>
              <h2 className="section-head__title">Three steps to prevent downtime.</h2>
              <p className="section-head__desc">
                Enter parameters, get a diagnosis, act before the machine fails.
              </p>
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "var(--space-xl)",
              marginTop: "var(--space-2xl)",
            }}>
              {[
                {
                  step: "01",
                  title: "Submit readings",
                  desc: "Enter live machine parameters — temperature, vibration, pressure, run-hours — through a simple form. No sensor integration needed.",
                },
                {
                  step: "02",
                  title: "AI diagnosis",
                  desc: "GenbaGuard cross-references your readings against safe ranges for that machine type and returns a risk level, likely cause, and urgency window.",
                },
                {
                  step: "03",
                  title: "Act with confidence",
                  desc: "Clear, prioritized maintenance recommendations. Log the fix. Review trends. Alert supervisors when a critical risk is detected.",
                },
              ].map((item, i) => (
                <div
                  key={item.step}
                  className="card reveal"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <p className="mono-label" style={{ color: "var(--color-accent)", marginBottom: "var(--space-sm)" }}>
                    {item.step}
                  </p>
                  <h3 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-xl)",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: "var(--color-ink)",
                    margin: 0,
                    marginBottom: "var(--space-sm)",
                  }}>
                    {item.title}
                  </h3>
                  <p style={{
                    fontSize: "var(--text-sm)",
                    color: "var(--color-muted)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section" style={{ background: "var(--color-paper-2)" }}>
          <div className="container">
            <div className="section-head reveal">
              <p className="section-head__eyebrow">Capabilities</p>
              <h2 className="section-head__title">Everything you need to keep the floor running.</h2>
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "var(--space-lg)",
              marginTop: "var(--space-2xl)",
            }}>
              {[
                {
                  label: "Risk assessment",
                  title: "Multi-parameter AI",
                  desc: "Temperature, vibration, pressure, production load — GenbaGuard reads them together, not in isolation, and flags risk before any single threshold is crossed.",
                },
                {
                  label: "Output format",
                  title: "Structured diagnosis",
                  desc: "Every analysis returns risk level, likely cause, recommended action, urgency window, and confidence — a format engineers can act on immediately.",
                },
                {
                  label: "History",
                  title: "Full audit trail",
                  desc: "Every reading and every AI response is logged, timestamped, and searchable by machine ID. Trend review for supervisors, accountability for operators.",
                },
                {
                  label: "Alerts",
                  title: "Critical-risk notification",
                  desc: "High and Critical results auto-flag the assigned supervisor. No one waits for a breakdown to learn about a problem that was already diagnosed.",
                },
                {
                  label: "Profiles",
                  title: "Persistent machine data",
                  desc: "Save machine metadata once. Operators don&rsquo;t re-enter type, age, or specs each session. Profiles improve prediction accuracy over time.",
                },
                {
                  label: "Expert voice",
                  title: "Domain-trained responses",
                  desc: "GenbaGuard acts as a certified industrial maintenance expert — not a generic chatbot. Recommendations are specific enough to relay directly to an engineer.",
                },
              ].map((feature, i) => (
                <div
                  key={feature.label}
                  className="card reveal"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <p className="mono-label" style={{ color: "var(--color-accent)", marginBottom: "var(--space-2xs)" }}>
                    {feature.label}
                  </p>
                  <h3 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-lg)",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: "var(--color-ink)",
                    margin: 0,
                    marginBottom: "var(--space-xs)",
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    fontSize: "var(--text-sm)",
                    color: "var(--color-muted)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}>
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark band — Assistant Preview */}
        <section className="section card--graphite" style={{ borderRadius: 0, borderInline: "none" }}>
          <div className="container">
            <div className="reveal" style={{ textAlign: "center", marginBottom: "var(--space-2xl)" }}>
              <p className="mono-label" style={{ color: "var(--color-accent)", marginBottom: "var(--space-sm)" }}>
                Live demo
              </p>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-3xl)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "oklch(94% 0.006 260)",
                margin: 0,
                lineHeight: 1.15,
              }}>
                See what GenbaGuard sees.
              </h2>
              <p style={{
                fontSize: "var(--text-md)",
                color: "oklch(72% 0.006 260)",
                maxWidth: "55ch",
                margin: "var(--space-md) auto 0",
                lineHeight: 1.65,
              }}>
                Submit a machine reading and get a structured diagnosis in seconds. Here&rsquo;s what the response looks like:
              </p>
            </div>

            <div className="card--graphite reveal" style={{
              maxWidth: "680px",
              margin: "0 auto",
              padding: "var(--space-lg)",
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-sm)",
              lineHeight: 1.7,
              overflow: "auto",
            }}>
              <div style={{
                display: "flex",
                gap: "var(--space-xs)",
                marginBottom: "var(--space-md)",
                paddingBottom: "var(--space-sm)",
                borderBottom: "1px solid var(--color-graphite-rule)",
              }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "oklch(55% 0.18 25 / 0.6)" }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "oklch(65% 0.14 80 / 0.6)" }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "oklch(58% 0.15 150 / 0.6)" }} />
                <span style={{ marginLeft: "auto", fontSize: "var(--text-xs)", color: "oklch(60% 0.006 260)" }}>
                  diagnosis.json
                </span>
              </div>
              <pre style={{ margin: 0, color: "oklch(82% 0.006 260)" }}>
                <code>{`{
  "machineId": "CNC-04",
  "riskLevel": "High",
  "likelyCause": "Spindle bearing degradation — vibration signature matches early-stage raceway spalling",
  "recommendedAction": "Inspect and replace spindle bearing within 72 operating hours. Reduce feed rate by 20 % until maintenance window.",
  "urgencyWindow": "72 operating hours",
  "confidence": "High"
}`}</code>
              </pre>
              <div style={{
                marginTop: "var(--space-md)",
                paddingTop: "var(--space-sm)",
                borderTop: "1px solid var(--color-graphite-rule)",
                display: "flex",
                gap: "var(--space-xs)",
                alignItems: "center",
              }}>
                <span className="badge badge--high">High risk</span>
                <span style={{ fontSize: "var(--text-xs)", color: "oklch(60% 0.006 260)" }}>
                  Analyzed from temperature, vibration &amp; run-hour parameters
                </span>
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "var(--space-xl)" }}>
              <Link href="/assistant" className="btn btn--graphite" style={{ padding: "0.75rem 2rem", fontSize: "var(--text-base)" }}>
                Try it with your machine data
              </Link>
            </div>
          </div>
        </section>

        {/* CTA strip */}
        <section className="section" style={{ textAlign: "center" }}>
          <div className="container">
            <div className="reveal">
              <p className="mono-label" style={{ color: "var(--color-accent)", marginBottom: "var(--space-sm)" }}>
                Get started
              </p>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-3xl)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "var(--color-ink)",
                margin: 0,
                lineHeight: 1.15,
              }}>
                Stop fixing. Start predicting.
              </h2>
              <p style={{
                fontSize: "var(--text-md)",
                color: "var(--color-muted)",
                maxWidth: "48ch",
                margin: "var(--space-md) auto var(--space-lg)",
                lineHeight: 1.65,
              }}>
                Enter your first machine reading. GenbaGuard will tell you what&rsquo;s at risk — no setup, no sensor integration, no training data required.
              </p>
              <Link href="/assistant" className="btn btn--primary" style={{ padding: "0.75rem 2rem", fontSize: "var(--text-base)" }}>
                Diagnose a machine now
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="container foot-line">
        <p className="foot-line__copy">
          &copy; {new Date().getFullYear()} GenbaGuard AI &middot; Predictive maintenance for the shop floor
        </p>
        <ul className="foot-line__links">
          <li><Link href="/assistant">Assistant</Link></li>
          <li><Link href="/dashboard">Dashboard</Link></li>
          <li><Link href="/history">History</Link></li>
          <li><Link href="/machines">Machines</Link></li>
        </ul>
      </footer>
    </>
  );
}
