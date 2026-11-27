"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Reports whether a demo should animate on its own: the element is in the viewport, the tab is
 * visible, the visitor has not asked for reduced motion, and nothing has paused it.
 */
export function useAutoplay(ref: RefObject<HTMLElement | null>, paused: boolean): boolean {
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onVisibility = () => setVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return inView && visible && !reduceMotion && !paused;
}
