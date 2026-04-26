"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Home, BarChart3, Briefcase, Layers, Mail } from "lucide-react";
import { PROFILE, NAV_LINKS, LINKS } from "@/lib/constants";

export default function Navigation() {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    const sections = document.querySelectorAll(
      "#home, #numbers, #profile, #career, #work, #contact"
    );
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, []);

  const icons = [Home, BarChart3, Briefcase, Layers, Mail];

  return (
    <>
      {/* Desktop nav */}
      <nav
        className="hidden md:flex fixed top-0 left-0 right-0 items-center z-40"
        style={{
          height: "var(--nav-height)",
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(20px) saturate(180%)",
          boxShadow: "0 1px 0 rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--content-max-width)",
            margin: "0 auto",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 clamp(1rem, 0.5rem + 2vw, 2rem)",
          }}
        >
          <div className="flex items-center gap-4">
            {PROFILE.hasHeadshot ? (
              <div
                className="rounded-full overflow-hidden"
                style={{ width: 28, height: 28 }}
              >
                <Image
                  src="/headshot.jpg"
                  alt={PROFILE.name}
                  width={28}
                  height={28}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div
                className="rounded-full flex items-center justify-center"
                style={{
                  width: 28,
                  height: 28,
                  background: "var(--blue-core)",
                }}
              >
                <span
                  style={{
                    color: "#fff",
                    fontSize: 12,
                    fontWeight: 700,
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {PROFILE.name.charAt(0)}
                </span>
              </div>
            )}
            <div className="flex gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link${active === link.href ? " active" : ""}`}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 6,
                    ...(active === link.href
                      ? {
                          color: "var(--blue-bright)",
                          background: "var(--blue-glow)",
                        }
                      : {}),
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {LINKS.linkedin && (
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-xs)",
                  color: "var(--text-muted)",
                  textDecoration: "none",
                }}
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile bottom bar */}
      <nav
        className="flex md:hidden fixed bottom-0 left-0 right-0 z-40"
        style={{
          height: 60,
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(20px) saturate(180%)",
          borderTop: "1px solid var(--border-faint)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            width: "100%",
          }}
        >
          {NAV_LINKS.map((link, i) => {
            const Icon = icons[i];
            return (
              <a
                key={link.href}
                href={link.href}
                className="flex flex-col items-center gap-0.5"
                style={{
                  textDecoration: "none",
                  color:
                    active === link.href
                      ? "var(--blue-bright)"
                      : "var(--text-muted)",
                  transition: "color 180ms ease",
                }}
              >
                <Icon size={20} />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-xs)",
                  }}
                >
                  {link.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
