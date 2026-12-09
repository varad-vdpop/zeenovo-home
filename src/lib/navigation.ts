import type { Navigation as NavigationGlobal } from "@/payload-types";

type MenuLink = NonNullable<NavigationGlobal["menus"][number]["sections"]>[number]["links"][number];
export type AvailabilityBadge = NonNullable<MenuLink["badge"]>;

export type NavigationLink = {
  label: string;
  href: string;
  /** Shown as a small pill after the label. */
  badge?: AvailabilityBadge;
};

export type NavigationSection = {
  label: string;
  links: readonly NavigationLink[];
};

export type NavigationMenu = {
  label: string;
  href: string;
  sections: readonly NavigationSection[];
};

export type AccountLinks = Pick<NavigationGlobal, "demo" | "accounts">;

export function menusOf(navigation: NavigationGlobal): NavigationMenu[] {
  return navigation.menus.map((menu) => ({
    label: menu.label,
    href: menu.href,
    sections: (menu.sections ?? []).map((section) => ({
      label: section.label,
      links: section.links.map((link) => ({ label: link.label, href: link.href, badge: link.badge ?? undefined })),
    })),
  }));
}
