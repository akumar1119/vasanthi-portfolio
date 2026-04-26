"use client";

import { CONTACT, LINKS } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="contact-glow">
      <div
        style={{
          maxWidth: "640px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          className="section-header reveal"
          style={{ justifyContent: "center" }}
        >
          <span className="section-number">05</span>
        </div>

        <h2
          className="reveal"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-2xl)",
            fontWeight: 700,
            color: "var(--text-primary)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            marginBottom: "var(--space-6)",
          }}
        >
          {CONTACT.headline}
        </h2>

        <p
          className="reveal"
          style={{
            maxWidth: "44ch",
            margin: "0 auto var(--space-10)",
            fontSize: "var(--text-lg)",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            fontFamily: "var(--font-body)",
          }}
        >
          {CONTACT.subCopy.join("\n\n")}
        </p>

        <div
          className="reveal"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "var(--space-4)",
            marginBottom: "var(--space-8)",
          }}
        >
          <a
            href={LINKS.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic"
            style={{
              background: "var(--blue-core)",
              color: "#fff",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              fontWeight: 500,
              minHeight: 44,
              padding: "0.75rem 1.5rem",
              borderRadius: 6,
              border: "none",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "0 0 24px rgba(37, 99, 235, 0.4)";
              el.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "none";
              el.style.transform = "translateY(0)";
            }}
          >
            Book a Call →
          </a>

          {LINKS.linkedin && (
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic"
              style={{
                background: "transparent",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                fontWeight: 500,
                minHeight: 44,
                padding: "0.75rem 1.5rem",
                borderRadius: 6,
                border: "1px solid var(--border-subtle)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--border-visible)";
                el.style.color = "var(--text-primary)";
                el.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--border-subtle)";
                el.style.color = "var(--text-secondary)";
                el.style.transform = "translateY(0)";
              }}
            >
              Connect on LinkedIn
            </a>
          )}
        </div>

        {LINKS.email && (
          <div className="reveal" style={{ marginBottom: "var(--space-4)" }}>
            <a
              href={`mailto:${LINKS.email}`}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                color: "var(--text-ghost)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color =
                  "var(--blue-bright)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color =
                  "var(--text-ghost)";
              }}
            >
              Email Me →
            </a>
          </div>
        )}

        <p
          className="reveal"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            color: "var(--text-ghost)",
            borderTop: "1px solid var(--border-faint)",
            paddingTop: "var(--space-6)",
            maxWidth: 200,
            margin: "0 auto",
          }}
        >
          {CONTACT.responseTime}
        </p>
      </div>
    </section>
  );
}
