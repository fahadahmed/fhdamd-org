import type { Stage } from "../data/stage";

export interface NavLink {
  href: string;
  label: string;
}

export interface Features {
  readonly journal: boolean;
  readonly pressKit: boolean;
}

/** Section links use "/#id" so they work from any page, not just the home page. */
export function navLinks(features: Features): NavLink[] {
  return [
    { href: "/#day", label: "A day" },
    { href: "/#everywhere", label: "Everywhere" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/#faq", label: "FAQ" },
    ...(features.journal ? [{ href: "/journal", label: "Journal" }] : []),
  ];
}

/** Before launch the call to action goes to the join section; once launched it goes straight to the App Store. */
export const JOIN_HREF = "/#join";

export function ctaHref(stage: Stage, appStoreUrl: string): string {
  return stage === "launched" ? appStoreUrl : JOIN_HREF;
}

/** The filled call to action in the nav; its words (per stage) come from the site settings. */
export function navCta(buttons: Record<Stage, string>, stage: Stage, appStoreUrl: string): NavLink {
  return { href: ctaHref(stage, appStoreUrl), label: buttons[stage] };
}

export function footerLinks(features: Features, contactEmail: string): NavLink[] {
  return [
    ...(features.journal ? [{ href: "/journal", label: "Journal" }] : []),
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/support", label: "Support" },
    ...(features.pressKit ? [{ href: "/press", label: "Press kit" }] : []),
    { href: `mailto:${contactEmail}`, label: "Contact" },
    { href: "https://fhdamd.dev", label: "fhdamd.dev" },
  ];
}
