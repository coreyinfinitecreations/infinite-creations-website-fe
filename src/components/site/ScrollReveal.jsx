import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

const TARGETS =
  ".ic-page > section:not(.ic-hero) .ic-wrap > *, .ic-page > div > section:not(.ic-hero) .ic-wrap > *, .ic-page .ic-grid > .ic-cell, .ic-page .ic-rowbox, .ic-page .ic-care, .ic-page .ic-mock";

// Fades blocks up once as they scroll into view. Does nothing for visitors who
// prefer reduced motion, and content stays visible if this never runs.
export default function ScrollReveal() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("ic-anim");
    const els = [...document.querySelectorAll(TARGETS)].filter(
      (el) => !el.closest(".ic-modal") && !el.closest(".ic-footer")
    );
    els.forEach((el) => {
      el.classList.add("ic-reveal");
      const cell = el.classList.contains("ic-cell")
        ? [...el.parentElement.children].indexOf(el)
        : 0;
      el.style.setProperty("--rd", `${Math.min(cell, 5) * 80}ms`);
    });
    window.__icRevealEls = els;
  }, [pathname]);

  useEffect(() => {
    const els = window.__icRevealEls || [];
    if (!els.length) return undefined;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
