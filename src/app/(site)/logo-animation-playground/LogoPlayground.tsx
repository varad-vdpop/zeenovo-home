"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import LogoMark from "@/lib/logo-motion/LogoMark";
import { ADJUSTABLE, EASINGS, HOVER, INTRO, LogoView, OPTIONS, SPINS, START_POINTS, aimPose, type Clip, type ClipSettings, type EasingKey, type OptionKey, type Spin, type StartPoint } from "@/lib/logo-motion/engine";
import { recordGif } from "./record";
import styles from "./playground.module.css";

const SPEEDS = [0.25, 0.5, 1, 1.25, 1.5, 2] as const;
const BACKGROUNDS = [["white", "White"], ["soft", "Soft"], ["grid", "Grid"]] as const;
type Background = (typeof BACKGROUNDS)[number][0];
const LOOP_HOLD = 900; // ms the finished logo holds before a looping intro starts again

type Player = { clip: Clip; mode: "intro" | "hover"; t: number; playing: boolean; aim: number | null; turn: number };

const seconds = (ms: number) => (ms / 1000).toFixed(2) + "s";
const clipFor = (key: OptionKey, settings: ClipSettings) => ADJUSTABLE[key]?.make(settings) ?? INTRO[key];
const defaultStarts = Object.fromEntries(Object.entries(ADJUSTABLE).map(([key, a]) => [key, a!.start ?? "bottom"])) as Partial<Record<OptionKey, StartPoint>>;
const BACKGROUND_FILL: Record<string, string> = { white: "#ffffff", soft: "#f5f6fb", grid: "#ffffff" };

export default function LogoPlayground() {
  const [selected, setSelected] = useState<OptionKey>(OPTIONS[0].key);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [loop, setLoop] = useState(false);
  const [follow, setFollow] = useState(false);
  const [background, setBackground] = useState<Background>("white");
  const [starts, setStarts] = useState(defaultStarts);
  const [gifProgress, setGifProgress] = useState<number | null>(null);
  const [gifError, setGifError] = useState("");
  const [rotate, setRotate] = useState(true);
  const [ease, setEase] = useState<EasingKey>("smooth");
  const [spin, setSpin] = useState<Spin>("right");

  const stageSvg = useRef<SVGSVGElement>(null);
  const barSvg = useRef<SVGSVGElement>(null);
  const scrub = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const views = useRef<LogoView[]>([]);
  const player = useRef<Player>({ clip: INTRO[OPTIONS[0].key], mode: "intro", t: 0, playing: false, aim: null, turn: 0 });
  const settings = useRef({ speed: 1, loop: false });
  settings.current = { speed, loop };
  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  const adjustable = selected in ADJUSTABLE;
  const hasStart = !!ADJUSTABLE[selected]?.start;
  const startFrom: StartPoint = starts[selected] ?? "bottom";
  const hasSpin = !!ADJUSTABLE[selected]?.spin;
  const clipSettings: ClipSettings = { from: startFrom, rotate, ease, spin };
  const intro = clipFor(selected, clipSettings);
  const introRef = useRef(intro);
  introRef.current = intro;
  const option = OPTIONS.find((o) => o.key === selected)!;

  // Draw the player's current frame on both logos and move the scrubber, without re-rendering React.
  const paint = useCallback(() => {
    const p = player.current;
    if (p.aim !== null) views.current.forEach((v) => v.draw(aimPose(p.turn)));
    else if (p.t >= p.clip.dur) views.current.forEach((v) => v.rest());
    else { const pose = p.clip.at(p.t); views.current.forEach((v) => v.draw(pose)); }
    const shown = p.mode === "intro" ? Math.min(p.t, p.clip.dur) : p.clip.dur;
    if (scrub.current) scrub.current.value = String(Math.round(shown));
    if (clock.current) clock.current.textContent = seconds(shown);
  }, []);

  const start = useCallback((clip: Clip, mode: Player["mode"]) => {
    Object.assign(player.current, { clip, mode, t: 0, playing: true, aim: null, turn: 0 });
    setPlaying(true);
  }, []);

  useEffect(() => {
    views.current = [stageSvg.current, barSvg.current].filter(Boolean).map((svg) => new LogoView(svg!));
    let last = performance.now(), raf = 0;
    const frame = (now: number) => {
      const dt = Math.min(64, now - last); last = now;
      const p = player.current, { speed: sp, loop: lp } = settings.current;
      if (p.playing) {
        p.t += dt * sp;
        if (p.t >= p.clip.dur) {
          if (p.mode === "hover") { Object.assign(p, { clip: introRef.current, mode: "intro", t: Infinity, playing: false }); setPlaying(false); }
          else if (lp) { if (p.t >= p.clip.dur + LOOP_HOLD * sp) p.t = 0; }
          else { p.playing = false; setPlaying(false); }
        }
        paint();
      } else if (p.aim !== null) {
        p.turn += (p.aim - p.turn) * (1 - Math.exp(-dt / 170));
        if (p.aim === 0 && Math.abs(p.turn) < 0.003) p.aim = null;
        paint();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [paint]);

  // Picking an option plays it from the start (unless the viewer prefers reduced motion on first load).
  const firstLoad = useRef(true);
  useEffect(() => {
    const still = firstLoad.current && matchMedia("(prefers-reduced-motion: reduce)").matches;
    firstLoad.current = false;
    if (still) { Object.assign(player.current, { clip: introRef.current, mode: "intro", t: Infinity, playing: false, aim: null }); paint(); return; }
    start(introRef.current, "intro");
  }, [selected, start, paint]);

  const togglePlay = () => {
    const p = player.current;
    if (p.playing) { p.playing = false; setPlaying(false); return; }
    if (p.mode !== "intro" || p.t >= p.clip.dur) start(intro, "intro");
    else { p.playing = true; p.aim = null; setPlaying(true); }
  };

  // When the list sits under the preview (narrow screens), bring the preview back into view.
  const playerBox = useRef<HTMLElement>(null);
  const pick = (key: OptionKey) => {
    if (key === selected) start(clipFor(key, { ...clipSettings, from: starts[key] ?? "bottom" }), "intro"); else setSelected(key);
    const box = playerBox.current;
    if (box && matchMedia("(max-width: 960px)").matches && box.getBoundingClientRect().top < 0) {
      box.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
  };

  // Records the selected animation, with its current start point and rotation setting, on the stage background.
  const downloadGif = async () => {
    if (!stageSvg.current || gifProgress !== null) return;
    setGifError(""); setGifProgress(0);
    try {
      const blob = await recordGif(stageSvg.current, intro, BACKGROUND_FILL[background], setGifProgress);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `zeenovo-logo-${option.label.toLowerCase().replace(/\s+/g, "-")}${hasStart ? `-from-${startFrom}` : ""}${hasSpin ? `-spin-${spin}` : ""}${adjustable ? `-${ease}${rotate ? "" : "-no-rotation"}` : ""}.gif`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setGifError("Couldn't make the GIF. Try again.");
    } finally {
      setGifProgress(null);
    }
  };

  const onScrub = (value: number) => {
    Object.assign(player.current, { clip: intro, mode: "intro", t: value, playing: false, aim: null });
    setPlaying(false);
    paint();
  };

  // Hovering the large logo: one calm turn, or with "follow" ticked the mark turns with the pointer.
  const aim = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    player.current.aim = ((e.clientX - r.left) / r.width - 0.5) * 1.75;
  };
  const onEnter = (e: React.PointerEvent<SVGSVGElement>) => {
    if (player.current.playing) return;
    if (follow) aim(e); else start(HOVER, "hover");
  };
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => { if (follow && !player.current.playing) aim(e); };
  const onLeave = () => { if (player.current.aim !== null) player.current.aim = 0; };

  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <span className={styles.kicker}>Internal</span>
        <h1>Logo animation playground</h1>
        <p>Pick an animation from the list to play it in the preview. Scrub through it, slow it down or speed it up, loop it or hover the logo for its hover turn.</p>
      </header>

      <div className={styles.layout}>
        <section ref={playerBox} className={styles.player} aria-label="Preview">
          <div className={`${styles.stage} ${styles[background]}`}>
            <LogoMark svgRef={stageSvg} className={styles.stageLogo} />
            {/* Pointer handlers sit on a transparent layer the same size as the logo, so React never re-renders the SVG. */}
            <svg className={styles.hit} viewBox="0 0 143 45" aria-hidden="true" onPointerEnter={onEnter} onPointerMove={onMove} onPointerLeave={onLeave} />
          </div>

          <div className={styles.controls}>
            <div className={styles.transport}>
              <button type="button" className={styles.primary} onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
                {playing ? <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.5" /><rect x="14" y="5" width="4" height="14" rx="1.5" /></svg>
                  : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6Z" /></svg>}
              </button>
              <input ref={scrub} className={styles.scrub} type="range" min={0} max={intro.dur} step={10} defaultValue={0}
                aria-label="Animation time" onInput={(e) => onScrub(Number(e.currentTarget.value))} />
              <span className={styles.time}><span ref={clock}>0.00s</span> / {seconds(intro.dur)}</span>
            </div>
            <div className={styles.options}>
              <button type="button" className={styles.secondary} onClick={() => start(intro, "intro")}>Replay</button>
              <button type="button" className={styles.secondary} onClick={() => start(HOVER, "hover")}>Hover turn</button>
              <button type="button" className={`${styles.secondary} ${styles.download}`} onClick={downloadGif} aria-busy={gifProgress !== null}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" /></svg>
                {gifProgress === null ? "Download GIF" : `Making GIF ${Math.round(gifProgress * 100)}%`}
              </button>
              {gifError && <span className={styles.error} role="alert">{gifError}</span>}
              {hasStart && (
                <div className={styles.startFrom}>
                  <span id="start-from">Start from</span>
                  <div className={styles.segment} role="group" aria-labelledby="start-from">
                    {START_POINTS.map(([key, label]) => (
                      <button type="button" key={key} aria-pressed={startFrom === key}
                        onClick={() => { setStarts({ ...starts, [selected]: key }); start(clipFor(selected, { ...clipSettings, from: key }), "intro"); }}>{label}</button>
                    ))}
                  </div>
                </div>
              )}
              {hasSpin && (
                <div className={styles.startFrom}>
                  <span id="spin">Planets turn</span>
                  <div className={styles.segment} role="group" aria-labelledby="spin">
                    {SPINS.map(([key, label]) => (
                      <button type="button" key={key} aria-pressed={spin === key}
                        onClick={() => { setSpin(key); start(clipFor(selected, { ...clipSettings, spin: key }), "intro"); }}>{label}</button>
                    ))}
                  </div>
                </div>
              )}
              {adjustable && (
                <label className={styles.check}>
                  <input type="checkbox" checked={rotate} onChange={(e) => { setRotate(e.target.checked); start(clipFor(selected, { ...clipSettings, rotate: e.target.checked }), "intro"); }} /> Rotate into place
                </label>
              )}
              {adjustable && (
                <div className={styles.startFrom}>
                  <span id="easing">Easing</span>
                  <div className={styles.segment} role="group" aria-labelledby="easing">
                    {EASINGS.map((e) => (
                      <button type="button" key={e.key} aria-pressed={ease === e.key} title={`cubic-bezier(${e.curve.join(", ")})`}
                        onClick={() => { setEase(e.key); start(clipFor(selected, { ...clipSettings, ease: e.key }), "intro"); }}>{e.label}</button>
                    ))}
                  </div>
                </div>
              )}
              <div className={styles.segment} role="group" aria-label="Speed">
                {SPEEDS.map((s) => <button type="button" key={s} aria-pressed={speed === s} onClick={() => setSpeed(s)}>{s}×</button>)}
              </div>
              <div className={styles.segment} role="group" aria-label="Background">
                {BACKGROUNDS.map(([key, label]) => <button type="button" key={key} aria-pressed={background === key} onClick={() => setBackground(key)}>{label}</button>)}
              </div>
              <label className={styles.check}><input type="checkbox" checked={loop} onChange={(e) => setLoop(e.target.checked)} /> Loop</label>
              <label className={styles.check}><input type="checkbox" checked={follow} onChange={(e) => setFollow(e.target.checked)} /> Hover follows the cursor</label>
            </div>
          </div>

          <div className={styles.about}>
            <p className={styles.eyebrow}>{option.label}{option.badge && <><span>New</span><span>{option.badge}</span></>}{option.recommended && <span>Recommended</span>}</p>
            <h2>{option.title}</h2>
            <p>{option.text}</p>
          </div>

          <div className={styles.navbar}>
            <span className={styles.cap}>Navbar, actual size</span>
            <div className={styles.bar}>
              <LogoMark svgRef={barSvg} className={styles.barLogo} />
              <span className={styles.links}><i>Platform</i><i>Solutions</i><i>Provinces</i><i>Pricing</i></span>
            </div>
          </div>
        </section>

        <nav className={styles.list} aria-label="Animations">
          <p className={styles.listTitle}>Animations <span>{OPTIONS.length}</span></p>
          <ul>
            {OPTIONS.map((o) => (
              <li key={o.key}>
                <button type="button" className={styles.item} aria-current={o.key === selected ? "true" : undefined}
                  onClick={() => pick(o.key)}>
                  <span className={styles.itemIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6Z" /></svg></span>
                  <span className={styles.itemText}>
                    <span className={styles.itemLabel}>{o.label}</span>
                    <span className={styles.itemTitle}>{o.title}</span>
                    {(o.badge || o.recommended) && (
                      <span className={styles.badges}>
                        {o.badge && <span className={styles.badge}>New</span>}
                        {o.badge && <span className={styles.version}>{o.badge}</span>}
                        {o.recommended && <span className={styles.badge}>Recommended</span>}
                      </span>
                    )}
                  </span>
                  <span className={styles.itemMeta}>
                    <span>{seconds(INTRO[o.key].dur)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
