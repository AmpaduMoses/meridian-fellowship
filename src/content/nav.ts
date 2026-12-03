export interface NavLink {
  label: string;
  /** Hash (`#about`) for anchor links, path (`/prayer`) for route links. */
  href: string;
  /** `anchor` scrolls on the homepage. `route` goes to its own page. */
  kind: 'anchor' | 'route';
}

export interface NavContent {
  siteName: string;
  links: NavLink[];
  ctaLabel: string;
}

export const navContent: NavContent = {
  siteName: "The Meridian Fellowship",
  links: [
    { label: "Home", href: "#hero", kind: "anchor" },
    { label: "About", href: "#about", kind: "anchor" },
    { label: "Gatherings", href: "#gatherings", kind: "anchor" },
    { label: "Testimonials", href: "#testimonials", kind: "anchor" },
    { label: "Prayer", href: "/prayer", kind: "route" },
  ],
  ctaLabel: "Become a member",
};
