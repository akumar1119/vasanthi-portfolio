"use client";

import { useEffect } from "react";

export function useMagneticButtons() {
  useEffect(() => {
    const buttons = document.querySelectorAll<HTMLAnchorElement>(".btn-magnetic");
    const handlers = new Map<HTMLElement, { move: (e: MouseEvent) => void; leave: () => void }>();

    buttons.forEach((btn) => {
      const move = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        btn.style.transform = `translate(${dx * 0.15}px, ${dy * 0.15}px)`;
      };
      const leave = () => {
        btn.style.transform = "translate(0, 0)";
      };
      btn.addEventListener("mousemove", move);
      btn.addEventListener("mouseleave", leave);
      handlers.set(btn, { move, leave });
    });

    return () => {
      handlers.forEach(({ move, leave }, btn) => {
        btn.removeEventListener("mousemove", move);
        btn.removeEventListener("mouseleave", leave);
      });
    };
  }, []);
}
