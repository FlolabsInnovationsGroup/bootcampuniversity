"use client";

import { useEffect } from "react";

/**
 * Scroll reveals for `.rv` elements. Content is visible by default; hiding only starts once the observer is live,
 * anything already in view is shown at once, and a 6 s timer plus hashchange/beforeprint reveal the rest.
 * `?static=1` and reduced motion show everything without animation.
 */
export function Reveals() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const staticMode = /[?&]static=1/.test(window.location.search);
    root.classList.add("js");
    if (staticMode) root.classList.add("static");

    const rvs = Array.from(document.querySelectorAll<HTMLElement>(".bcu16 .rv"));
    const revealAll = () => rvs.forEach((el) => el.classList.add("in"));
    let io: IntersectionObserver | null = null;
    let timer: number | undefined;

    if (!staticMode && !reduce && "IntersectionObserver" in window && rvs.length) {
      const observer = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              observer.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -6% 0px", threshold: 0 }
      );
      io = observer;
      rvs.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("in");
      });
      root.classList.add("rv-on");
      rvs.forEach((el) => {
        if (!el.classList.contains("in")) observer.observe(el);
      });
      timer = window.setTimeout(revealAll, 6000); // failsafe: nothing stays hidden
      window.addEventListener("hashchange", revealAll);
      window.addEventListener("beforeprint", revealAll);
    } else revealAll();

    return () => {
      io?.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", revealAll);
      window.removeEventListener("beforeprint", revealAll);
      root.classList.remove("rv-on", "static", "js");
    };
  }, []);

  return null;
}
