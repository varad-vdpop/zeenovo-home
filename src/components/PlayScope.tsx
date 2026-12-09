"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Plays the illustration animations once, the first time each one scrolls into view. The root gets data-motion once it
// mounts (never when the visitor asks for reduced motion), and every [data-anim] inside it (or the root itself when
// there are none) starts at data-play="0", which stylesheets use to hold the drawing paused on its starting state. When
// at least a third of it is visible it switches to data-play="1" for good: the story plays through and stays on its
// finished state, with no replay when it scrolls back in. Without JavaScript or with reduced motion no animation is
// declared, so each illustration shows its finished, static state.
export default function PlayScope({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const marked = root.querySelectorAll<HTMLElement>("[data-anim]");
    const targets = marked.length ? [...marked] : [root];
    targets.forEach((target) => target.setAttribute("data-play", "0"));
    root.setAttribute("data-motion", "");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-play", "1");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
