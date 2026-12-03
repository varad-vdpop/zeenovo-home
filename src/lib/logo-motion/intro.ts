// The navbar logo's intro plays on every page load (see components/NavLogo). LOGO_INTRO_SCRIPT runs in <head> before
// the first paint and marks <html> with data-logo-intro="pending" unless the visitor prefers reduced motion.
// globals.css hides the finished logo while that mark is there, so the full logo never flashes before the intro
// starts. Kept out of the client component so the server layout can inline it.
export const LOGO_INTRO_SCRIPT = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.logoIntro="pending"}catch(e){}`;
