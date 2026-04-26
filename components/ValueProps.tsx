"use client";

import { VALUE_PROPS } from "@/lib/constants";

function ValueCard({
  title,
  description,
  tools,
  size,
  index,
}: {
  title: string;
  description: string;
  tools: readonly string[];
  size: "medium" | "large";
  index: number;
}) {
  const isSpotlight = size === "large";

  return (
    <div
      className={`value-grid-item${isSpotlight ? " card--spotlight" : ""}`}
      style={
        {
          "--i": index,
          padding: isSpotlight ? "var(--space-8)" : "var(--space-6)",
          ...(!isSpotlight
            ? {
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-lg)",
              }
            : {}),
        } as React.CSSProperties
      }
      onMouseEnter={(e) => {
        if (!isSpotlight) {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "var(--border-accent)";
          el.style.boxShadow = "0 0 20px var(--blue-glow)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isSpotlight) {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "var(--border-subtle)";
          el.style.boxShadow = "none";
        }
      }}
    >
      <h3
        style={{
          fontSize: isSpotlight ? "var(--text-xl)" : "var(--text-base)",
          fontWeight: 700,
          color: "var(--text-primary)",
          lineHeight: 1.3,
          position: "relative",
          zIndex: 1,
          marginBottom: "var(--space-3)",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: isSpotlight ? "var(--text-base)" : "var(--text-sm)",
          color: "var(--text-secondary)",
          lineHeight: 1.7,
          position: "relative",
          zIndex: 1,
          marginBottom: "var(--space-4)",
        }}
      >
        {description}
      </p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--space-2)",
          marginTop: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {tools.map((tool) => (
          <span key={tool} className="badge">
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ValueProps() {
  return (
    <section id="work" className="section-alt">
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        <div className="section-header reveal">
          <span className="section-number">04</span>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--text-muted)",
              letterSpacing: "0.12em",
              marginTop: "var(--space-2)",
            }}
          >
            WHAT I DO
          </p>
        </div>

        <div className="reveal-children">
          <div className="value-grid">
            {VALUE_PROPS.map((prop, index) => (
              <ValueCard
                key={prop.title}
                title={prop.title}
                description={prop.description}
                tools={prop.tools}
                size={prop.size}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
