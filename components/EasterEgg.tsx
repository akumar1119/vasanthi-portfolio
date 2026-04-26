"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { PROFILE } from "@/lib/constants";

export default function EasterEgg() {
  useEffect(() => {
    let buffer = "";

    const handleKeyDown = (e: KeyboardEvent) => {
      buffer += e.key.toLowerCase();
      if (buffer.length > 20) buffer = buffer.slice(-20);

      if (buffer.endsWith(PROFILE.easterEggWord.toLowerCase())) {
        buffer = "";
        const colors = ["#2563eb", "#3b82f6", "#f59e0b", "#f1f5f9"];

        setTimeout(() => {
          confetti({
            particleCount: 60,
            spread: 80,
            origin: { x: 0.5, y: 0.6 },
            colors,
          });
        }, 0);
        setTimeout(() => {
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { x: 0.2, y: 0.7 },
            colors,
          });
        }, 80);
        setTimeout(() => {
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { x: 0.8, y: 0.7 },
            colors,
          });
        }, 160);
        setTimeout(() => {
          confetti({
            particleCount: 100,
            spread: 120,
            origin: { x: 0.5, y: 0.5 },
            colors,
          });
        }, 240);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return null;
}
