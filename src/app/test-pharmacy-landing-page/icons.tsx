import type { ReactNode } from "react";

type IconProps = { className?: string };

export const IconSearch = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.34-4.34" />
  </svg>
);

export const IconArrowUpRight = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

export const IconArrowRight = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const IconArrowLeft = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5" />
    <path d="m11 6-6 6 6 6" />
  </svg>
);

export const IconChevronDown = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const IconCheck = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconClose = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconPin = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.25" />
  </svg>
);

// The pill and syringe are the live page's own chip artwork.
export const IconPill = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth="1.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 7.438L6.5 7.313C7.474 7.313 9.421 5.747 10.2 5.163C10.7193 4.77353 11.3509 4.563 12 4.563C12.6491 4.563 13.2807 4.77353 13.8 5.163C14.579 5.747 16.526 7.313 17.5 7.313L19 7.438M5 7.438V16.438M5 7.438C4.54573 7.22399 4.04474 7.12825 3.54357 7.15967C3.04239 7.19108 2.55728 7.34864 2.13329 7.6177C1.7093 7.88676 1.36017 8.2586 1.11834 8.69869C0.876505 9.13878 0.749803 9.63284 0.75 10.135C0.749929 11.4216 1.11594 12.6817 1.80529 13.768C2.49464 14.8544 3.47886 15.7221 4.643 16.27L5 16.438M5 16.438L8.285 18.409C9.40679 19.0833 10.6912 19.439 12 19.438C13.3088 19.439 14.5932 19.0833 15.715 18.409L19 16.438M19 7.438V16.438M19 7.438C19.4543 7.22399 19.9553 7.12825 20.4564 7.15967C20.9576 7.19108 21.4427 7.34864 21.8667 7.6177C22.2907 7.88676 22.6398 8.2586 22.8817 8.69869C23.1235 9.13878 23.2502 9.63284 23.25 10.135C23.2501 11.4216 22.8841 12.6817 22.1947 13.768C21.5054 14.8544 20.5211 15.7221 19.357 16.27L19 16.438M9.5 12.188H14.5M12 14.688V9.688" />
  </svg>
);

export const IconSyringe = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 23.0625 22.8842" strokeWidth="1.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16.4408 8.59587L11.8255 3.98054L3.98054 11.8255C3.85913 11.9465 3.76281 12.0904 3.69708 12.2487C3.63136 12.4071 3.59752 12.5769 3.59752 12.7483C3.59752 12.9198 3.63136 13.0896 3.69708 13.2479C3.76281 13.4063 3.85913 13.5501 3.98054 13.6712L6.44154 16.138C6.57507 16.2718 6.7337 16.378 6.90835 16.4505C7.08299 16.523 7.27021 16.5603 7.45929 16.5603C7.64837 16.5603 7.8356 16.523 8.01024 16.4505C8.18488 16.378 8.34351 16.2718 8.47704 16.138" />
    <path d="M0.75 19.6713L3.05767 17.3637M10.4416 2.59671L11.8255 3.98054M13.2103 5.36533L16.4408 2.13479M18.2865 3.98054L15.056 7.21108M15.056 0.75L19.6713 5.36533M16.5625 14.228V18.5405M14.4063 16.3842H18.7188M4.4415 14.1331L2.13383 16.4408L3.97958 18.2865L6.28725 15.9789L4.4415 14.1331ZM22.3125 14.9467C22.3156 16.6204 21.7473 18.245 20.7018 19.5519C19.6563 20.8589 18.196 21.7698 16.5625 22.1342C14.929 21.7698 13.4687 20.8589 12.4232 19.5519C11.3777 18.245 10.8094 16.6204 10.8125 14.9467V12.7905C10.8125 12.4093 10.964 12.0436 11.2335 11.774C11.5031 11.5045 11.8688 11.353 12.25 11.353H20.875C21.2562 11.353 21.6219 11.5045 21.8915 11.774C22.161 12.0436 22.3125 12.4093 22.3125 12.7905V14.9467Z" />
  </svg>
);

export const IconPulse = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.4 12.6A5.4 5.4 0 0 0 12 5.9a5.4 5.4 0 0 0-8.4 6.7L12 20.5l3.1-3" />
    <path d="M3 12h4l1.5-3 3 6 1.5-3H21" />
  </svg>
);

export const IconScript = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.5 3h8.25L19 7.25V19.5A1.5 1.5 0 0 1 17.5 21h-11A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3Z" />
    <path d="M14.5 3v4.5H19" />
    <path d="M9 11.5V17M9 11.5h2.25a1.75 1.75 0 0 1 0 3.5H9M11 15l3 3M14 15l-3 3" />
  </svg>
);

export const groupIcon: Record<string, (p: IconProps) => ReactNode> = {
  vaccines: IconSyringe,
  "minor-ailments": IconPill,
  "health-checks": IconPulse,
  prescriptions: IconScript,
};

// The hero's line field: 16 phase-shifted sine waves, same geometry as the live page.
const WAVES = Array.from({ length: 16 }, (_, i) => {
  const amplitude = 70 + 3 * i;
  const peak = 150 - (175 / 15) * i;
  let d = "";
  for (let x = 0; x <= 640; x += 10) {
    const y = 160 + amplitude * Math.sin((2 * Math.PI * (x - peak)) / 600 + Math.PI / 2);
    d += `${x === 0 ? "M" : " L"}${x} ${y.toFixed(1)}`;
  }
  return { d, opacity: [0.25, 0.37, 0.49, 0.61][i % 4] };
});

export function WaveLines({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 320" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      {WAVES.map((wave) => (
        <path key={wave.d} d={wave.d} opacity={wave.opacity} />
      ))}
    </svg>
  );
}

export function ChainMark({ className }: IconProps) {
  // Placeholder mark: the live page loads each chain's own logo from storage.
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M12 7c6 2.5 6 8 0 11s-6 8.5 0 11" stroke="#7c6cf2" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20 7c-4.5 2-5 5.5-2.2 8.2" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="7" r="2.6" fill="#7c6cf2" />
      <circle cx="12" cy="29" r="2.6" fill="#3b82f6" />
    </svg>
  );
}
