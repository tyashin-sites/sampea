/**
 * The shape of `src/config/site.ts` — the ONE place every brand string and
 * hard fact lives. The Studio writes that file from the customer's intake;
 * nothing in it is invented by a model. Kit components read it; custom
 * sections must read it too rather than restating facts.
 */
export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  domain: string;
  locale: string;
  language: string;
  contact: {
    phoneE164: string | null;
    phoneDisplay: string | null;
    whatsappNumber: string | null;
    whatsappMessage: string;
    email: string | null;
  };
  address: {
    line: string | null;
    locality: string | null;
    country: string | null;
  };
  hours: { summary: string | null };
  nav: NavItem[];
  legalNav: NavItem[];
  socials: { label: string; href: string }[];
  /**
   * Short service facts the owner confirmed (the site's service strip). An
   * online store repeats them on every product page. Absent = none.
   */
  service?: { label: string; href?: string }[];
  /**
   * Set on sites built as an online store: the header shows the cart and the
   * footer adds live categories (and recent posts when the blog is on).
   */
  commerce?: {
    enabled: boolean;
    blog: boolean;
    /** The shop page's own name ("The collection"), for breadcrumbs. */
    shopLabel?: string;
    /**
     * Built before the store could sell: the site's action is the launch
     * list. Once the store can take a payment the action reads as the shop
     * (lib/action.ts), with no rebuild.
     */
    prelaunch?: boolean;
    /** The line above the launch-list form; absent = the kit default. */
    launchNote?: string;
    /**
     * Stills of the owner's own 3D model, one per brand tone (files of this
     * site), set only when the owner said the model is the shape of every
     * product. A product with no second photo shows one in the collection.
     */
    rangeStills?: string[];
  };
}

export interface Cta {
  label: string;
  href: string;
}

export function derive(config: SiteConfig) {
  const tel = config.contact.phoneE164 ? `tel:${config.contact.phoneE164}` : null;
  const whatsapp = config.contact.whatsappNumber
    ? `https://wa.me/${config.contact.whatsappNumber}?text=${encodeURIComponent(config.contact.whatsappMessage)}`
    : null;
  const mailto = config.contact.email ? `mailto:${config.contact.email}` : null;
  const fullAddress = [config.address.line, config.address.locality, config.address.country]
    .filter(Boolean)
    .join(', ');
  const mapsEmbed = fullAddress
    ? `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`
    : null;
  return { tel, whatsapp, mailto, fullAddress: fullAddress || null, mapsEmbed };
}
