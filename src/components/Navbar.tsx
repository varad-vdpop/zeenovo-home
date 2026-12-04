"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { asset } from "@/lib/assets";
import { navigationMenus, type NavigationMenu } from "@/lib/navigation";
import NavLogo from "./NavLogo";

// The same sign-in and sign-up addresses as the footer's Logins column.
const LOGIN = {
  patient: "https://patient.zeenovo.com/login",
  pharmacy: "https://pharmacy.zeenovo.com/login",
  signup: "https://auth.zeenovo.com/signup",
};
import styles from "./Navbar.module.css";

function FigmaArrow({ primary = false, direction = "up" }: { primary?: boolean; direction?: "up" | "right" | "left" }) {
  return (
    <span data-cta-icon className={styles.arrowFrame} aria-hidden="true">
      <Image
        className={`${styles.arrowIcon} ${direction === "right" ? styles.arrowRight : direction === "left" ? styles.arrowLeft : ""}`}
        src={primary ? asset.navbarArrowPrimary : asset.navbarArrowOutline}
        alt=""
        width={21.2549}
        height={21.2549}
      />
    </span>
  );
}

export default function Navbar() {
  const navbarRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [pointerNavigation, setPointerNavigation] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<NavigationMenu | null>(null);
  const reduceMotion = useReducedMotion();
  const animateDesktop = pointerNavigation && !reduceMotion;
  const tabTransition = animateDesktop
    ? { duration: 0.25, ease: [0.77, 0, 0.175, 1] as const }
    : { duration: 0 };
  const panelTransition = animateDesktop
    ? { duration: 0.2, ease: [0.23, 1, 0.32, 1] as const }
    : { duration: reduceMotion ? 0.1 : 0 };
  const selectedMenu = navigationMenus.find((menu) => menu.label === activeMenu && menu.sections.length > 0);
  const pathname = usePathname();

  // Choosing a page closes the mega menu, so the new page is in view straight away. The pointer is usually still over
  // the panel when the link is clicked, so hovering alone would keep it open.
  function closeDesktop() {
    setActiveMenu(null);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }

  // Also close it whenever the page changes some other way (back, forward, a link elsewhere on the page).
  useEffect(() => { setActiveMenu(null); }, [pathname]);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (navbarRef.current && !navbarRef.current.contains(event.target as Node)) setActiveMenu(null);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveMenu(null);
        if (mobileOverlayRef.current) {
          setMobileOpen(false);
          setMobileMenu(null);
          mobileToggleRef.current?.focus();
        }
      }
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    function trapMobileFocus(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const buttons = mobileOverlayRef.current?.querySelectorAll<HTMLButtonElement>("button");
      if (!buttons?.length) return;
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", trapMobileFocus);
    return () => document.removeEventListener("keydown", trapMobileFocus);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (mobileMenu) backRef.current?.focus();
    else closeRef.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobileOpen, mobileMenu]);

  function closeMobile() {
    setMobileOpen(false);
    setMobileMenu(null);
    mobileToggleRef.current?.focus();
  }

  return (
    <header
      ref={navbarRef}
      className={`${styles.navbar} ${selectedMenu ? styles.navbarOpen : ""}`}
      onMouseLeave={() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setActiveMenu(null);
      }}
    >
      <div className={styles.leftGroup}>
        <Link className={styles.logo} href="/" aria-label="ZeeNovo home">
          <NavLogo />
        </Link>
        <LayoutGroup id="zeenovo-desktop-navigation">
          <nav className={styles.links} aria-label="Main navigation">
            {navigationMenus.map((menu) => menu.sections.length === 0 ? (
              // A menu with no sections (Pricing) is a plain link to its page.
              <Link
                key={menu.label}
                href={menu.href}
                className={activeMenu === menu.label ? styles.activeLink : ""}
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setPointerNavigation(true);
                    setActiveMenu(menu.label);
                  }
                }}
                onFocus={() => setActiveMenu(menu.label)}
                onClick={() => setActiveMenu(null)}
              >
                {activeMenu === menu.label && (
                  <motion.span className={styles.activePill} layoutId="active-tab" initial={false} style={{ borderRadius: 8 }} transition={tabTransition} aria-hidden="true" />
                )}
                <span className={styles.linkLabel}>{menu.label}</span>
              </Link>
            ) : (
              <button
                key={menu.label}
                type="button"
                className={activeMenu === menu.label ? styles.activeLink : ""}
                aria-expanded={menu.sections.length > 0 ? activeMenu === menu.label : undefined}
                aria-controls={menu.sections.length > 0 && activeMenu === menu.label ? "desktop-mega-menu" : undefined}
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setPointerNavigation(true);
                    setActiveMenu(menu.label);
                  }
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setPointerNavigation(false);
                  setActiveMenu(menu.label);
                }}
                onClick={(event) => { setPointerNavigation(event.detail !== 0); setActiveMenu(menu.label); }}
              >
                {activeMenu === menu.label && (
                  <motion.span className={styles.activePill} layoutId="active-tab" initial={false} style={{ borderRadius: 8 }} transition={tabTransition} aria-hidden="true" />
                )}
                <span className={styles.linkLabel}>{menu.label}</span>
              </button>
            ))}
          </nav>
        </LayoutGroup>
      </div>

      <div className={styles.actions} onMouseEnter={() => setActiveMenu(null)}>
        <a className={styles.patientLogin} href={LOGIN.patient}>Patient Login</a>
        <a data-cta className={styles.pharmacyLogin} href={LOGIN.pharmacy}>
          <FigmaArrow />
          <span>Pharmacy Login</span>
          <Image className={styles.loginStroke} src={asset.navbarLoginStroke} alt="" width={169} height={49} />
        </a>
        <a data-cta className={styles.register} href={LOGIN.signup}>
          <FigmaArrow primary />
          <span>Start Free Trial</span>
        </a>
      </div>

      <button
        ref={mobileToggleRef}
        className={styles.mobileToggle}
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation"
        onClick={() => { setMobileOpen(true); setMobileMenu(null); setActiveMenu(null); }}
      >
        <span className={styles.hamburgerIcon} aria-hidden="true"><span /></span>
      </button>

      <AnimatePresence initial={false}>
        {selectedMenu && (
          <motion.div
            layout
            className={styles.megaPanel}
            id="desktop-mega-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={panelTransition}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={selectedMenu.label}
                className={styles.menuContent}
                initial={{ opacity: 0, transform: animateDesktop ? "translateY(5px)" : "translateY(0px)" }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={{ opacity: 0, transform: animateDesktop ? "translateY(-5px)" : "translateY(0px)" }}
                transition={panelTransition}
              >
                <div className={`${styles.menuColumns} ${selectedMenu.sections.length === 1 ? styles.singleSection : ""} ${selectedMenu.label === "Platforms" ? styles.productColumns : ""}`}>
                  {selectedMenu.sections.map((section) => (
                    <div className={styles.menuSection} key={section.label}>
                      <h2>{section.label}</h2>
                      <div className={styles.sectionLinks}>
                        {section.links.map((link) => <Link href={link.href} key={`${section.label}-${link.href}`} onClick={closeDesktop}>{link.label}{link.badge && <span className={styles.badge}>{link.badge}</span>}</Link>)}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {mobileOpen && (
        <div ref={mobileOverlayRef} className={styles.mobileOverlay} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className={styles.mobileHeader}>
            <Link href="/" aria-label="ZeeNovo home" onClick={closeMobile}>
              <Image src={asset.navbarLogo} alt="ZeeNovo" width={143} height={45} />
            </Link>
            <button ref={closeRef} className={styles.mobileClose} type="button" aria-label="Close navigation menu" onClick={closeMobile}>
              <span className={styles.closeIcon} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.mobileContent}>
            {mobileMenu ? (
              <div className={styles.mobilePage} key={mobileMenu.label}>
                <button ref={backRef} className={styles.backButton} type="button" onClick={() => setMobileMenu(null)}>
                  <FigmaArrow direction="left" /> Back
                </button>
                <h2>{mobileMenu.label}</h2>
                {mobileMenu.sections.map((section) => (
                  <div className={styles.mobileSection} key={section.label}>
                    <h3>{section.label}</h3>
                    {section.links.map((link) => <Link href={link.href} key={`${section.label}-${link.href}`} onClick={closeMobile}>{link.label}{link.badge && <span className={styles.badge}>{link.badge}</span>}</Link>)}
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.mobilePage}>
                <p className={styles.mobileEyebrow}>Explore</p>
                {/* The logo goes home, so there is no Home row. Menus that open a page of links come first, with an
                    arrow; plain links (Pricing) follow them, without one. */}
                {navigationMenus.filter((menu) => menu.sections.length > 0).map((menu) => (
                  <button className={styles.mobileCategory} type="button" key={menu.label} onClick={() => setMobileMenu(menu)}>
                    {menu.label}<FigmaArrow direction="right" />
                  </button>
                ))}
                {navigationMenus.filter((menu) => menu.sections.length === 0).map((menu) => (
                  <Link className={styles.mobileCategory} href={menu.href} key={menu.label} onClick={closeMobile}>{menu.label}</Link>
                ))}
                <Link data-cta className={styles.mobileDemo} href="/book-a-demo" onClick={closeMobile}>Book a Demo<FigmaArrow primary /></Link>
                <div className={styles.mobileActions}>
                  <a href={LOGIN.patient}>Patient Login</a>
                  <a href={LOGIN.pharmacy}>Pharmacy Login</a>
                  <a href={LOGIN.signup}>Start Free Trial</a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
