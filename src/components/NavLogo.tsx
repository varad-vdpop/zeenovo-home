"use client";

import { useCallback, useEffect, useRef } from "react";
import LogoMark from "@/lib/logo-motion/LogoMark";
import { INTRO, LogoView, type Clip } from "@/lib/logo-motion/engine";

// The navbar logo, drawn live so it can play the Ascent intro (Option C in /logo-animation-playground) and the hover
// turn. The intro plays on every page load, only when the <head> script in lib/logo-motion/intro.ts has marked the
// page (data-logo-intro="pending"; not with reduced motion). Without JavaScript, globals.css shows the logo again
// after a few seconds. Hovering with a mouse plays the whole intro again, once per hover, never over a run in progress.

const DELAY = 0; // ms after the page is ready; the intro starts from an empty mark, so it can begin at once

export default function NavLogo() {
  const svg = useRef<SVGSVGElement>(null);
  const play = useRef<((clip: Clip, delay?: number) => void) | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (!svg.current) return;
    const root = document.documentElement, view = new LogoView(svg.current);
    let raf = 0;
    play.current = (clip, delay = 0) => {
      cancelAnimationFrame(raf);
      busy.current = true;
      let begin = 0;
      view.draw(clip.at(0));
      const frame = (now: number) => {
        if (!begin) begin = now + delay;
        const t = Math.max(0, now - begin);
        if (t >= clip.dur) { view.rest(); busy.current = false; delete root.dataset.logoIntro; return; }
        view.draw(clip.at(t));
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };
    const intro = root.dataset.logoIntro === "pending";
    if (intro) { root.dataset.logoIntro = "playing"; play.current(INTRO.ascent, DELAY); }
    // If the effect is torn down mid-intro (React's development double run), leave it ready to start again.
    return () => {
      cancelAnimationFrame(raf); play.current = null;
      if (busy.current) { view.rest(); busy.current = false; if (intro) root.dataset.logoIntro = "pending"; }
    };
  }, []);

  // Stable, so the memoised LogoMark never re-renders over the engine's drawing.
  const hover = useCallback((event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || busy.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    play.current?.(INTRO.ascent);
  }, []);

  return <LogoMark svgRef={svg} className="nav-logo-mark" onPointerEnter={hover} />;
}
