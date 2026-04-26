"use client";

import Hero from "@/components/Hero";
import NumbersBar from "@/components/NumbersBar";
import ProfileDossier from "@/components/ProfileDossier";
import CareerTimeline from "@/components/CareerTimeline";
import ValueProps from "@/components/ValueProps";
import Contact from "@/components/Contact";
import Navigation from "@/components/Navigation";
import ScrollProgress from "@/components/ScrollProgress";
import SpotlightCursor from "@/components/SpotlightCursor";
import EasterEgg from "@/components/EasterEgg";
import { useReveal } from "@/lib/useReveal";
import { useMagneticButtons } from "@/lib/useMagneticButtons";
import { METRICS, CAREER, INTEL_POSTS, OFF_CLOCK, PROFILE, LINKS } from "@/lib/constants";

export default function Home() {
  useReveal();
  useMagneticButtons();

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollProgress />
      <SpotlightCursor />
      <EasterEgg />
      <Navigation />

      <main id="main">
        <Hero />
        {METRICS.length > 0 && <NumbersBar />}
        <ProfileDossier />
        {CAREER.filter(r => !r.isTarget).length >= 2 && <CareerTimeline />}
        <ValueProps />
        {(INTEL_POSTS.length > 0 || OFF_CLOCK.length > 0) && null}
        <Contact />
      </main>

      <footer
        className="flex flex-col items-center gap-3 px-6 py-4 pb-20 md:pb-6"
        style={{ borderTop: "1px solid var(--border-faint)", background: "var(--bg-base)" }}
      >
        <div className="flex items-center justify-between w-full">
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </span>
          <div className="flex gap-4">
            {LINKS.linkedin && (
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--text-muted)", textDecoration: "none" }}>
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <a
          href="https://www.linkedin.com/in/aman-kumar110693/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            color: "var(--text-ghost)",
            textDecoration: "none",
            letterSpacing: "0.05em",
            transition: "color 180ms ease",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--blue-bright)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-ghost)"; }}
        >
          built with Launchfolio · Aman Kumar
        </a>
      </footer>
    </>
  );
}
