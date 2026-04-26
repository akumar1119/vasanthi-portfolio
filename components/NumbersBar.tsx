"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { METRICS } from "@/lib/constants";

function scrambleNumber(el: HTMLElement, finalValue: string) {
  const chars = "0123456789";
  let iterations = 0;
  const interval = setInterval(() => {
    el.textContent =
      el.textContent
        ?.split("")
        .map((char, i) => {
          if (i < iterations) return finalValue[i];
          if (/[0-9]/.test(char))
            return chars[Math.floor(Math.random() * chars.length)];
          return char;
        })
        .join("") ?? finalValue;
    iterations += 1 / 3;
    if (iterations >= finalValue.length) {
      clearInterval(interval);
      el.textContent = finalValue;
    }
  }, 30);
}

function MetricCard({
  metric,
  index,
}: {
  metric: (typeof METRICS)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);
  const [progressWidth, setProgressWidth] = useState(0);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProgressWidth(metric.progress);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, [metric.progress]);

  return (
    <div
      ref={cardRef}
      className="glow-card metric-card reveal"
      style={{ "--i": index } as React.CSSProperties}
      onMouseEnter={() => {
        if (numberRef.current) {
          scrambleNumber(numberRef.current, metric.displayValue);
        }
      }}
    >
      {/* Green dot */}
      <span
        style={{
          position: "absolute",
          top: 3,
          right: 3,
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "var(--green)",
          display: "inline-block",
          animation: "pulse-glow 2s ease-in-out infinite",
        }}
      />
      <div className="metric-label">
        {metric.trend === "up" ? (
          <TrendingUp size={12} style={{ display: "inline", marginRight: 4 }} />
        ) : (
          <TrendingDown size={12} style={{ display: "inline", marginRight: 4 }} />
        )}
        {metric.label}
      </div>
      <div ref={numberRef} className="metric-number tabular-nums">
        {metric.displayValue}
      </div>
      <div className="metric-progress">
        <div
          className="metric-progress-bar"
          style={{
            width: `${progressWidth}%`,
            transitionDelay: `${index * 0.1}s`,
          }}
        />
      </div>
      <div className="metric-sub">{metric.progressLabel}</div>
    </div>
  );
}

export default function NumbersBar() {
  if (METRICS.length === 0) return null;

  return (
    <section
      id="numbers"
      style={{
        background: "var(--bg-base)",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-faint)",
      }}
    >
      <div style={{ maxWidth: "var(--content-max-width)", margin: "0 auto" }}>
        <div className="section-header reveal">
          <span className="section-number">01</span>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--text-muted)",
              letterSpacing: "0.12em",
              marginTop: "var(--space-2)",
            }}
          >
            KEY METRICS
          </p>
        </div>

        <div className="reveal-children">
          <div
            className="metrics-row-1"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "var(--space-4)",
              marginBottom: "var(--space-4)",
            }}
          >
            {METRICS.slice(0, 3).map((metric, index) => (
              <MetricCard key={metric.label} metric={metric} index={index} />
            ))}
          </div>

          {METRICS.length > 3 && (
            <div
              className="metrics-row-2"
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${Math.min(
                  METRICS.slice(3).length,
                  2
                )}, 1fr)`,
                gap: "var(--space-4)",
                maxWidth: "calc(66.666% - var(--space-4) / 3)",
                margin: "0 auto",
              }}
            >
              {METRICS.slice(3).map((metric, index) => (
                <MetricCard
                  key={metric.label}
                  metric={metric}
                  index={index + 3}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
