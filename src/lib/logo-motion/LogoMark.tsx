import { memo, useId, type PointerEventHandler, type Ref } from "react";
import { MARK_PATH, WORD_PATH } from "./engine";

// The ZeeNovo logo with the extra parts the motion engine draws into: the live line, its two planets, the sun with its
// straight path (Option I), and the soft wipe that reveals the wordmark. At rest only the real mark and wordmark show.
function LogoMark({ svgRef, className, onPointerEnter }: { svgRef: Ref<SVGSVGElement>; className?: string; onPointerEnter?: PointerEventHandler<SVGSVGElement> }) {
  const uid = "zn" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg ref={svgRef} className={className} onPointerEnter={onPointerEnter} data-uid={uid} viewBox="0 0 143 45" fill="none" role="img" aria-label="ZeeNovo">
      <defs>
        <linearGradient id={`${uid}m`} x1="14.6066" y1="2.23006" x2="27.1325" y2="44.8493" gradientUnits="userSpaceOnUse"><stop stopColor="#440CBD" /><stop offset="1" stopColor="#27B3FF" /></linearGradient>
        <linearGradient id={`${uid}w`} x1="40.7178" y1="22.4443" x2="142.718" y2="22.4443" gradientUnits="userSpaceOnUse"><stop stopColor="#4B00B5" /><stop offset="1" stopColor="#006EFF" /></linearGradient>
        <linearGradient data-part="wipe" id={`${uid}g`} x1="18" y1="0" x2="40" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id={`${uid}k`} maskUnits="userSpaceOnUse" x="36" y="-2" width="112" height="49"><rect x="36" y="-2" width="112" height="49" fill={`url(#${uid}g)`} /></mask>
      </defs>
      <path data-part="real" fillRule="evenodd" clipRule="evenodd" d={MARK_PATH} fill={`url(#${uid}m)`} />
      <g data-part="live" visibility="hidden">
        <path data-part="axis" stroke={`url(#${uid}m)`} strokeWidth="0.9" strokeLinecap="round" opacity="0" />
        <circle data-part="sun" stroke={`url(#${uid}m)`} strokeWidth="1.1" fill="#fff" opacity="0" />
        <path data-part="trace" stroke={`url(#${uid}m)`} strokeWidth="1.985" strokeLinecap="round" strokeLinejoin="round" />
        <circle data-part="origin" fill={`url(#${uid}m)`} />
        <circle data-part="planet" fill={`url(#${uid}m)`} />
      </g>
      <path data-part="word" d={WORD_PATH} fill={`url(#${uid}w)`} />
    </svg>
  );
}

// Memoised: the engine sets attributes on these elements directly, so React never re-renders them.
export default memo(LogoMark);
