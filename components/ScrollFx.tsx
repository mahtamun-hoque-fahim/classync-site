"use client";

import { useEffect } from "react";

/**
 * `[data-reveal]` elements blur-fade in once they enter the viewport, and
 * `[data-drift]` art wanders on random CSS sines. The `fx` class on <html>
 * (set in layout.tsx before paint) gates the hidden start state, so the page
 * stays readable without JavaScript.
 */
export function ScrollFx() {
  useEffect(() => {
    (window as unknown as { __fx: boolean }).__fx = true;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    document.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
      const tx = rand(7, 12);
      const ty = rand(9, 15);
      el.style.setProperty("--dx", `${rand(8, 14).toFixed(1)}px`);
      el.style.setProperty("--dy", `${rand(8, 14).toFixed(1)}px`);
      el.style.setProperty("--tx", `${tx.toFixed(2)}s`);
      el.style.setProperty("--ty", `${ty.toFixed(2)}s`);
      el.style.setProperty("--ox", `${(-rand(0, tx)).toFixed(2)}s`);
      el.style.setProperty("--oy", `${(-rand(0, ty)).toFixed(2)}s`);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
