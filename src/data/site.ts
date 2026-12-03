/**
 * Site-level configuration — identity, navigation, contact.
 *
 * Everything the layout needs to render the shell lives here, so the design can
 * be re-skinned or re-personalised without touching components.
 *
 * PROVISIONAL VALUES are marked. They are placeholders derived from the owner's
 * own sites and the career handover, not confirmed public wording.
 */

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
  /** Small text shown next to the label in the sidebar footer. */
  handle: string;
}

export interface NavItem {
  label: string;
  href: string;
  /** Two-digit index rendered in the rail — an Astrofy-style detail. */
  index: string;
}

export const SITE = {
  url: "https://smojjofy.github.io",
  locale: "en-SG",

  /** PROVISIONAL — handover §11 flags the public presentation of the name as unconfirmed. */
  name: "Jaison Tan",
  monogram: "JT",

  /** PROVISIONAL — no final professional title has been chosen (handover §11). */
  role: "Creative Media & Applied AI",
  location: "Singapore",
  timezone: "GMT+8",

  title: "Jaison Tan — Creative Media & Applied AI",
  description:
    "Portfolio of Jaison Tan — a creative media and virtual production background, currently studying Applied Artificial Intelligence in Singapore.",

  /** Short positioning line used under the name in the hero. */
  tagline:
    "I build things across the seam between production craft and computing — motion, image and story on one side, software and applied AI on the other.",

  /**
   * Availability chip in the sidebar. Leave `null` to hide it entirely rather
   * than imply an availability that has not been agreed.
   */
  availability: null as string | null,
} as const;

export const NAV: NavItem[] = [
  { label: "Home", href: "/", index: "01" },
  { label: "About", href: "/about", index: "02" },
  { label: "Projects", href: "/projects", index: "03" },
  { label: "Creative", href: "/creative", index: "04" },
  { label: "Computing", href: "/computing", index: "05" },
];

/**
 * Contact links. `email` is the address already published in this repository's
 * public commit metadata — change or remove it here if that is not intended.
 */
export const SOCIALS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/smojjofy",
    icon: "github",
    handle: "@smojjofy",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jaison-tan-b5385b1a7/",
    icon: "linkedin",
    handle: "in/jaison-tan",
  },
  {
    label: "Email",
    href: "mailto:jaisontan03@hotmail.com",
    icon: "mail",
    handle: "jaisontan03@hotmail.com",
  },
];

export const FOOTER_NOTE =
  "Astro & Tailwind · design after Astrofy & Starfolio";
