"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE, SKILLS } from "@/lib/constants";

function SkillBar({
  name,
  level,
  example,
  index,
}: {
  name: string;
  level: number;
  example: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(level);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div
      ref={ref}
      className="reveal"
      style={{ "--i": index } as React.CSSProperties}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "var(--space-1)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            color: "var(--text-secondary)",
          }}
        >
          {name}
        </span>
      </div>
      <div
        style={{
          width: "100%",
          height: 4,
          background: "var(--bg-highlight)",
          borderRadius: 2,
          overflow: "hidden",
          marginBottom: hovered ? 4 : 0,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: "var(--blue-core)",
            borderRadius: 2,
            transition: "width 1s cubic-bezier(0.16,1,0.3,1)",
          }}
        />
      </div>
      <div
        style={{
          overflow: "hidden",
          maxHeight: hovered ? 24 : 0,
          opacity: hovered ? 1 : 0,
          transition: "max-height 200ms ease, opacity 200ms ease",
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-xs)",
          color: "var(--text-muted)",
          fontStyle: "italic",
        }}
      >
        {example}
      </div>
    </div>
  );
}

export default function ProfileDossier() {
  return (
    <section id="profile" className="section-alt">
      <div style={{ maxWidth: "var(--content-max-width)", margin: "0 auto" }}>
        <div className="section-header reveal">
          <span className="section-number">02</span>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--text-muted)",
              letterSpacing: "0.12em",
              marginTop: "var(--space-2)",
            }}
          >
            cat profile.json
          </p>
        </div>

        <div
          className="reveal"
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "16px",
            padding: "var(--space-8)",
            boxShadow:
              "0 0 0 1px var(--border-faint), 0 -1px 0 0 rgba(37, 99, 235, 0.2), 0 32px 64px rgba(0, 0, 0, 0.08)",
          }}
        >
          {/* Header row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "var(--space-3)",
              marginBottom: "var(--space-6)",
              paddingBottom: "var(--space-6)",
              borderBottom: "1px solid var(--border-faint)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-base)",
                fontWeight: 600,
                color: "var(--text-primary)",
                letterSpacing: "0.05em",
              }}
            >
              PROFILE: {PROFILE.name.toUpperCase()}
            </h2>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-2)",
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--green)",
                  display: "inline-block",
                  animation: "pulse-glow 2s ease-in-out infinite",
                }}
              />
              <span style={{ color: "var(--blue-bright)" }}>ACTIVE</span>
            </span>
          </div>

          {/* Two-column grid */}
          <div className="profile-grid">
            {/* Left: fields */}
            <div>
              {/* Block 1 */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-3)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-sm)",
                  marginBottom: "var(--space-6)",
                  paddingBottom: "var(--space-6)",
                  borderBottom: "1px solid var(--border-faint)",
                }}
              >
                <div>
                  <span style={{ color: "var(--text-muted)" }}>Role: </span>
                  <span style={{ color: "var(--text-primary)" }}>
                    {PROFILE.role}
                  </span>
                </div>
                <div>
                  <span style={{ color: "var(--text-muted)" }}>Company: </span>
                  <span style={{ color: "var(--text-primary)" }}>
                    {PROFILE.company}
                  </span>
                </div>
                <div>
                  <span style={{ color: "var(--text-muted)" }}>Location: </span>
                  <span style={{ color: "var(--text-primary)" }}>
                    {PROFILE.location} {PROFILE.flag}
                  </span>
                </div>
                <div>
                  <span style={{ color: "var(--text-muted)" }}>Target: </span>
                  <span style={{ color: "var(--text-primary)" }}>
                    {PROFILE.target}
                  </span>
                </div>
              </div>
              {/* Block 2 */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-3)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-sm)",
                }}
              >
                {PROFILE.education && (
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>
                      Education:{" "}
                    </span>
                    <span style={{ color: "var(--text-primary)" }}>
                      {PROFILE.education}
                    </span>
                  </div>
                )}
                {PROFILE.journey && (
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>
                      Journey:{" "}
                    </span>
                    <span style={{ color: "var(--text-primary)" }}>
                      {PROFILE.journey}
                    </span>
                  </div>
                )}
                {PROFILE.currently && (
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>
                      Currently:{" "}
                    </span>
                    <span style={{ color: "var(--text-primary)" }}>
                      {PROFILE.currently}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: skills + certs */}
            <div
              className="profile-right-col"
              style={{
                borderLeft: "1px solid var(--border-faint)",
                paddingLeft: "var(--space-8)",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-xs)",
                  color: "var(--text-muted)",
                  letterSpacing: "0.1em",
                  marginBottom: "var(--space-4)",
                }}
              >
                CORE COMPETENCIES
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-3)",
                }}
              >
                {SKILLS.map((skill, index) => (
                  <SkillBar key={skill.name} {...skill} index={index} />
                ))}
              </div>

              {PROFILE.certifications.length > 0 && (
                <div style={{ marginTop: "var(--space-6)" }}>
                  <h3
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xs)",
                      color: "var(--text-muted)",
                      letterSpacing: "0.1em",
                      marginBottom: "var(--space-4)",
                    }}
                  >
                    CERTIFICATIONS
                  </h3>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "var(--space-2)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-sm)",
                    }}
                  >
                    {PROFILE.certifications.map((cert) => (
                      <li
                        key={cert}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "var(--space-3)",
                          color: "var(--text-primary)",
                        }}
                      >
                        <span
                          style={{
                            color: "var(--blue-core)",
                            fontSize: "var(--text-xs)",
                            flexShrink: 0,
                            marginTop: "0.2em",
                          }}
                        >
                          &#x2713;
                        </span>
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
