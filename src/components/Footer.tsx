import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/assets";
import type { AccountLinks, NavigationLink, NavigationMenu } from "@/lib/navigation";
import type { Footer as FooterContent } from "@/payload-types";
import styles from "./Footer.module.css";
import Icon from "@/components/Icon";

type Group = { heading: string; links: readonly NavigationLink[] };

function footerGroups(navigationMenus: NavigationMenu[], { accounts }: AccountLinks, loginsHeading: string): Group[] {
  const topLevelLinks = navigationMenus.filter(menu => menu.sections.length === 0).map(menu => ({ label: menu.label, href: menu.href }));
  const navGroups: Group[] = navigationMenus.flatMap(menu => menu.sections.map(section => {
    const heading = menu.sections.length === 1 ? menu.label : section.label;
    return { heading, links: heading === "Company" ? [...section.links, ...topLevelLinks] : section.links };
  }));
  return [...navGroups, { heading: loginsHeading, links: [accounts.signup, accounts.patient, accounts.pharmacy, accounts.assure] }];
}

function FooterLink({ link }: { link: NavigationLink }) {
  return link.href.startsWith("http")
    ? <a href={link.href}>{link.label}</a>
    : <Link href={link.href}>{link.label}</Link>;
}

export default function Footer({ menus, links, content }: { menus: NavigationMenu[]; links: AccountLinks; content: FooterContent }) {
  const groups = footerGroups(menus, links, content.loginsHeading);
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <Link className={styles.brand} href="/" aria-label="ZeeNovo home">
              <span className={styles.markFrame} aria-hidden="true">
                <Image src={asset.footerMark} alt="" width={42.5759} height={39.1346} />
              </span>
              <span aria-hidden="true">ZeeNovo</span>
            </Link>
            <p className={styles.tagline}>{content.tagline}</p>
          </div>
          <div className={styles.contact}>
            <a data-cta className={styles.demo} href={links.demo.href}>
              {links.demo.label}<Icon name="arrowRight" size={18} />
            </a>
            <a className={styles.email} href={`mailto:${content.email}`}>{content.email}</a>
          </div>
        </div>

        <nav className={styles.groups} aria-label="Footer">
          {groups.map(group => (
            <div className={styles.group} key={group.heading}>
              <h2>{group.heading}</h2>
              <ul className={styles.items}>
                {group.links.map(link => <li key={link.href + link.label}><FooterLink link={link} /></li>)}
              </ul>
            </div>
          ))}
        </nav>

        <div className={styles.bar}>
          <p>{content.copyright}</p>
        </div>
      </div>

      {/* Oversized white wordmark, as wide as the content (so it stops growing at the content's max width),
          cropped by the bottom edge of the footer. */}
      <div className={styles.wordmarkFrame} aria-hidden="true"><span className={styles.wordmark}>ZeeNovo</span></div>
    </footer>
  );
}
