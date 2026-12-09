import type { PayloadRequest } from "payload";
import { navigationMenus } from "./legacy/navigation";

const link = (label: string, href: string) => ({ label, href });

export async function seedGlobals(req: PayloadRequest) {
  await req.payload.updateGlobal({
    slug: "navigation",
    req,
    data: {
      menus: navigationMenus.map((menu) => ({
        label: menu.label,
        href: menu.href,
        sections: menu.sections.map((section) => ({
          label: section.label,
          links: section.links.map((item) => ({ label: item.label, href: item.href, badge: item.badge })),
        })),
      })),
      demo: link("Book a Demo", "/book-a-demo"),
      accounts: {
        signup: link("Start Free Trial", "https://auth.zeenovo.com/signup"),
        patient: link("Patient Login", "https://patient.zeenovo.com/login"),
        pharmacy: link("Pharmacy Login", "https://pharmacy.zeenovo.com/login"),
        assure: link("Assure Login", "https://assure.zeenovo.com/login"),
      },
    },
  });
  await req.payload.updateGlobal({
    slug: "footer",
    req,
    data: {
      tagline: "Clinical services, safety and booking software for Canadian pharmacies.",
      email: "contact@zeenovo.com",
      loginsHeading: "Logins",
      copyright: "© 2026 ZeeNovo Health Inc. All rights reserved.",
    },
  });
}
