export interface NavLink {
  label: string;
  href: string;
}

export interface NavContent {
  siteName: string;
  links: NavLink[];
  ctaLabel: string;
}

export const navContent: NavContent = {
  siteName: "The Meridian Fellowship",
  links: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Gatherings", href: "#gatherings" },
    { label: "Testimonials", href: "#testimonials" },
  ],
  ctaLabel: "Become a member",
};
