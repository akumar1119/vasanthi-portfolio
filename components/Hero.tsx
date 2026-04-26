"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PROFILE, HERO, LINKS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
  const [scrollOpacity, setScrollOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const fade = Math.max(0, 1 - window.scrollY / 400);
      setScrollOpacity(fade);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      data-hero
      className="relative flex flex-col items-center justify-center"
      style={{ minHeight: "calc(100dvh - var(--nav-height))" }}
    >
      <div
        className="absolute inset-0 dot-grid pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center gap-6 text-center w-full max-w-3xl px-4 py-16"
      >
        <motion.div variants={fadeInUp}>
          {PROFILE.hasHeadshot ? (
            <div
              className="w-40 h-40 rounded-full overflow-hidden flex-shrink-0"
              style={{
                border: "2px solid var(--blue-core)",
                boxShadow: "0 0 30px rgba(37,99,235,0.3)",
              }}
            >
              <Image
                src="/headshot.jpg"
                alt={PROFILE.name}
                width={160}
                height={160}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          ) : (
            <div
              className="w-40 h-40 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: "var(--blue-core)",
                border: "2px solid rgba(59,130,246,0.5)",
                boxShadow: "0 0 30px rgba(37,99,235,0.3)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-hero)",
                  color: "#fff",
                  lineHeight: 1,
                }}
              >
                {PROFILE.name.charAt(0)}
              </span>
            </div>
          )}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="flex flex-col items-center gap-3"
        >
          <h1
            className="font-bold leading-none"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-hero)",
              background: "linear-gradient(135deg, #0f172a, #334155)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {PROFILE.name}
          </h1>

          <p
            className="uppercase tracking-[0.2em]"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-sm)",
              color: "var(--text-secondary)",
            }}
          >
            {HERO.tagline}
          </p>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-0.5 rounded-full"
            style={{ background: "var(--blue-core)" }}
          />
        </motion.div>

        <motion.p
          variants={fadeInUp}
          className="max-w-xl leading-relaxed"
          style={{ fontSize: "var(--text-lg)", color: "var(--text-secondary)" }}
        >
          {HERO.wordStatement.map((word, i) => (
            <span
              key={i}
              className="inline-block"
              style={{
                animation: "word-reveal 0.4s ease forwards",
                animationDelay: `${800 + i * 60}ms`,
                opacity: 0,
                marginRight: "0.25em",
              }}
            >
              {word}
            </span>
          ))}
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="flex gap-4 flex-wrap justify-center"
        >
          <a
            href={LINKS.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic inline-flex items-center justify-center px-6 rounded-lg font-semibold text-white no-underline"
            style={{
              background: "var(--blue-core)",
              minHeight: 44,
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
            }}
          >
            Book a Call
          </a>
          <a
            href="#numbers"
            className="btn-magnetic inline-flex items-center justify-center px-6 rounded-lg font-semibold no-underline border"
            style={{
              background: "transparent",
              color: "var(--text-secondary)",
              borderColor: "var(--border-subtle)",
              minHeight: 44,
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
            }}
          >
            View the Work
          </a>
        </motion.div>
      </motion.div>

      <div
        className="absolute bottom-20 md:bottom-8 right-4 md:right-8 flex flex-col items-center gap-1"
        style={{ opacity: scrollOpacity, transition: "opacity 150ms" }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            color: "var(--text-muted)",
          }}
        >
          Scroll
        </span>
        <ChevronDown size={16} style={{ color: "var(--text-muted)" }} />
      </div>
    </section>
  );
}
