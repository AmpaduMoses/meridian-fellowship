export interface TestimonialItem {
  quote: string;
  detail: string;
  memberSince: number;
  attribution: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const testimonialsContent = {
  viewPhotoLabel: 'View full photo of',
  closeLightboxLabel: 'Close photo',
  memberSinceLabel: 'member since',
} as const;

export const testimonials: TestimonialItem[] = [
  {
    quote: "Earl came round with a casserole the week I moved here. I’d only been to church once. I cried.",
    detail: "ICU nurse, moved from Atlanta in 2019",
    memberSince: 2019,
    attribution: "Grace A.",
    image: '/images/testimonial-grace-a.webp',
    alt: 'Photograph of Grace A., a member of the fellowship',
    width: 600,
    height: 600,
  },
  {
    quote: "I’ve been coming here since 1958. Pastors come and go, but somehow it always feels like the same shepherd.",
    detail: "retired schoolteacher, three dachshunds",
    memberSince: 1958,
    attribution: "Martha K.",
    image: '/images/testimonial-martha-k.webp',
    alt: 'Photograph of Martha K., a member of the fellowship',
    width: 1173,
    height: 1341,
  },
  {
    quote: "Two years sober. My brother at Meridian checks on me every single day, sometimes twice. I’ve never been this accountable to anyone in my life.",
    detail: "two years sober, hikes the Berkshires every Saturday",
    memberSince: 2016,
    attribution: "Daniel R.",
    image: '/images/testimonial-daniel-r.webp',
    alt: 'Photograph of Daniel R., a member of the fellowship',
    width: 1448,
    height: 1086,
  },
  {
    quote: "Every church I ever walked into looked at my tattoos first. Meridian just looked at me. I came here to be saved, and they told me I didn’t have to change a thing.",
    detail: "drummer, came to Youth Night with a friend",
    memberSince: 2025,
    attribution: "Jesse V.",
    image: '/images/testimonial-jesse-v.webp',
    alt: 'Photograph of Jesse V., a member of the fellowship',
    width: 1448,
    height: 1086,
  },
  {
    quote: "After my divorce I stopped going anywhere. A friend brought me along one Sunday, just to see. I haven’t missed a single week since. They’d notice if I did.",
    detail: "mechanic, never misses a Sunday since his divorce",
    memberSince: 2022,
    attribution: "Marcus T.",
    image: '/images/testimonial-marcus-t.webp',
    alt: 'Photograph of Marcus T., a member of the fellowship',
    width: 1086,
    height: 1448,
  },
  {
    quote: "After my husband passed, the house was so quiet. Now someone from Meridian is always there. I’m never alone, not even for a minute.",
    detail: "widowed in 2020; she and her husband walked these fields every evening",
    memberSince: 2021,
    attribution: "Hannah L.",
    image: '/images/testimonial-hannah-l.webp',
    alt: 'Photograph of Hannah L., a member of the fellowship',
    width: 1024,
    height: 1536,
  },
];
