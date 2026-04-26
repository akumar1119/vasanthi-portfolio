"use client";

import { CAREER } from "@/lib/constants";

function CareerCard({
  role,
  index,
}: {
  role: (typeof CAREER)[number];
  index: number;
}) {
  if (role.isTarget) {
    return (
      <div className="career-card reveal" style={{ "--i": index } as React.CSSProperties}>
        <div className="career-card-inner">
          <div className="career-card-front" style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
            <span style={{
              fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-ghost)",
              letterSpacing: "0.1em", marginBottom: "var(--space-3)",
            }}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center", marginBottom: "var(--space-3)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--blue-core)", display: "inline-block" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--blue-bright)" }}>TARGET</span>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--text-primary)", marginBottom: "var(--space-2)" }}>
              {role.company}
            </h3>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: "var(--space-4)" }}>
              {role.role}
            </p>
            <div style={{ width: 40, height: 1, background: "var(--border-subtle)", margin: "0 auto var(--space-4)" }} />
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              Open to opportunities{" "}
              <span style={{
                display: "inline-block", width: 2, height: "1em",
                background: "var(--blue-bright)", animation: "blink 1s step-end infinite",
                verticalAlign: "text-bottom",
              }} />
            </p>
          </div>
          <div className="career-card-back" style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--text-primary)" }}>
              Next role. Actively exploring.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="career-card reveal" style={{ "--i": index } as React.CSSProperties}>
      <div className="career-card-inner">
        <div className="career-card-front">
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-ghost)",
          }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: "var(--space-2)" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: role.stageColor, display: "inline-block" }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
              {role.stage}
            </span>
            {role.isCurrent && (
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 4, marginLeft: 8,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", display: "inline-block", animation: "pulse-glow 2s ease-in-out infinite" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--green)" }}>ACTIVE</span>
              </span>
            )}
          </div>
          <h3 style={{
            fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 700,
            color: "var(--text-primary)", marginTop: "var(--space-3)",
          }}>
            {role.company}
          </h3>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: 2 }}>
            {role.role}
          </p>
          <p style={{
            fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-ghost)",
            marginTop: "auto", paddingTop: "var(--space-3)",
          }}>
            {role.dates}
          </p>
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-ghost)", opacity: 0.6, marginTop: 4,
          }}>
            Hover to reveal →
          </span>
        </div>
        <div className="career-card-back" style={{ textAlign: "center" }}>
          <p style={{
            fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-muted)",
            letterSpacing: "0.1em", marginBottom: "var(--space-4)",
          }}>
            {role.stage}
          </p>
          <p style={{
            fontSize: "var(--text-sm)", color: "var(--text-primary)", lineHeight: 1.6,
            marginBottom: "var(--space-3)",
          }}>
            {role.win}
          </p>
          {role.metric && (
            <p style={{
              fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--blue-bright)", fontWeight: 700,
            }}>
              {role.metric}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CareerTimeline() {
  const nonTarget = CAREER.filter((r) => !r.isTarget);
  if (nonTarget.length < 2) return null;

  return (
    <section id="career">
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="section-header reveal">
          <span className="section-number">03</span>
          <p style={{
            fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-muted)",
            letterSpacing: "0.12em", marginTop: "var(--space-2)",
          }}>
            CAREER TIMELINE
          </p>
        </div>

        <div
          className="career-stage-headers"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${CAREER.length}, 1fr)`,
            gap: "var(--space-4)",
            marginBottom: "var(--space-6)",
          }}
        >
          {CAREER.map((role) => (
            <div
              key={role.company}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                color: "var(--text-ghost)",
                letterSpacing: "0.1em",
                textAlign: "center",
              }}
            >
              {role.stage}
            </div>
          ))}
        </div>

        <div
          className="career-connector"
          style={{
            position: "relative",
            marginBottom: "var(--space-4)",
            height: 2,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "10%",
              right: "10%",
              height: "100%",
              background:
                "linear-gradient(90deg, var(--blue-core), var(--blue-bright), var(--border-subtle) 85%, transparent)",
              opacity: 0.4,
              borderRadius: 1,
            }}
          />
        </div>

        <div
          className="career-cards-grid"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${CAREER.length}, 1fr)`,
            gap: "var(--space-4)",
          }}
        >
          {CAREER.map((role, index) => (
            <CareerCard key={role.company} role={role} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
