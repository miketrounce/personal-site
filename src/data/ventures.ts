// What Mike is up to. Add a new venture by adding an entry here.
// Leave a field out (or empty) and the page simply doesn't show it.

export interface VentureLink {
  label: string; // e.g. 'Website', 'Facebook', 'LinkedIn'
  href: string;
}

export interface Venture {
  name: string;
  role?: string; // Mike's part in it, e.g. 'Founder'
  blurb?: string; // one or two sentences, in Mike's words
  links: VentureLink[];
  video?: { src: string; poster: string };
  past?: boolean; // true = shown under "Earlier work"
}

export const ventures: Venture[] = [
  {
    name: 'Sunflower Gardens',
    role: 'Founder',
    blurb: 'My gardening business.',
    links: [
      { label: 'Website', href: 'https://sunflower-gardens.co.uk/' },
      // TODO: { label: 'Facebook', href: 'https://www.facebook.com/…' },
    ],
  },
  {
    name: 'Spruce Insight Consulting',
    links: [
      // TODO: { label: 'LinkedIn', href: 'https://www.linkedin.com/company/…' },
    ],
  },
  {
    name: 'Zoos Drinks',
    links: [],
  },
  {
    name: 'The Greensman',
    blurb: "Freddy's landscaping business — I helped him get found and get organised.",
    links: [{ label: 'Website', href: 'https://thegreensmanlandscaping.co.uk/' }],
    video: { src: '/media/greensman-v5.mp4', poster: '/freddy-greensman.jpg' },
    past: true,
  },
];
