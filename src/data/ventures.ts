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
    name: 'Spruce Insight Consulting',
    role: 'Co-founder',
    links: [
      { label: 'Website', href: 'https://spruceinsight.com/' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/spruce-insight-consulting' },
    ],
  },
  {
    name: 'ZOOZ Drinks',
    role: 'Strategic Advisor',
    blurb:
      "The UK's fastest-growing social elixir. We're raising £1.5m of follow-on money to increase the number of distribution points to 1,000 and then add Sainsbury's and Tesco.",
    links: [
      { label: 'Website', href: 'https://www.zoozdrinks.com/' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/zoozdrinks' },
      { label: 'Instagram', href: 'https://www.instagram.com/zoozdrink' },
    ],
  },
  {
    name: 'Sunflower Gardens',
    role: 'Founder',
    blurb: 'Gardening and landscaping business serving Surrey, Hampshire and West Sussex.',
    links: [
      { label: 'Website', href: 'https://sunflower-gardens.co.uk/' },
      // TODO: { label: 'Facebook', href: 'https://www.facebook.com/…' },
    ],
  },
  {
    name: 'Exante Data',
    role: 'Director of FlowPro',
    blurb: 'I directed FlowPro, a premium service powered by Exante Data.',
    links: [{ label: 'Website', href: 'https://exantedata.com/' }],
    past: true,
  },
  {
    name: 'The Greensman',
    blurb: "Freddy's landscaping business — I helped him get found and get organised.",
    links: [{ label: 'Website', href: 'https://thegreensmanlandscaping.co.uk/' }],
    past: true,
  },
];
