// Footer: the chain's name and blurb on the left, links on the right, the legal line, then the chain's
// name set large across the bottom with the hero's wave lines behind it.

import type { CSSProperties } from "react";
import s from "./landing.module.css";
import { chain, groups } from "./data";
import { IconArrowUpRight, WaveLines } from "./icons";

export function SiteFooter() {
  return (
    <footer className={s.foot}>
      <div className={s.wrap}>
        <div className={s.footTop}>
          <div className={s.footBrand}>
            <span className={s.footName}>{chain.name}</span>
            <p className={s.footBlurb}>
              {chain.name} pharmacies across {chain.province}. Book a service online at the one nearest you.
            </p>
            <a className={s.footButton} href="#find">
              <IconArrowUpRight className={s.icon16} />
              Book a service
            </a>
          </div>

          <div className={s.footLinks}>
            <nav aria-label="Services" className={s.footNav}>
              <span className={s.footLabel}>Services</span>
              <ul className={s.footList}>
                {groups.map((group) => (
                  <li key={group.id}>
                    <a className={s.footLink} href="#services">
                      {group.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Legal" className={s.footNav}>
              <span className={s.footLabel}>Legal</span>
              <ul className={s.footList}>
                <li>
                  <a className={s.footLink} href="#">
                    Privacy policy
                  </a>
                </li>
                <li>
                  <a className={s.footLink} href="#">
                    Terms
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className={s.footLegal}>
          <span>© 2026 {chain.name}. All rights reserved.</span>
          <span>Booking by ZeeNovo Health</span>
        </div>

        {/* Font size is fitted to the name's length so any chain name spans the footer width. */}
        <div className={s.wordmarkStage} aria-hidden="true">
          <WaveLines className={s.wordmarkWave} />
          <p className={s.wordmark} style={{ "--chars": chain.name.length } as CSSProperties}>
            {chain.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
