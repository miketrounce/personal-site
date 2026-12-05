// What Mike is up to. Add a new venture by adding an entry here.
// Images and logos live in public/ventures/. Link `icon` keys come from icons.ts
// (website, linkedin, facebook, instagram, x, youtube, …).

export interface VentureLink {
  icon: string;
  label: string; // for screen readers and hover
  href: string;
}

export interface Venture {
  name: string;
  role?: string; // Mike's part in it, e.g. 'Founder'
  image: string; // the big picture on the card
  imagePos?: string; // CSS object-position to steer the crop, e.g. 'center 25%'
  imageBg?: string; // set for logos/banners: shows the whole image on this colour instead of cropping
  logo?: string; // small round badge
  links: VentureLink[];
  past?: boolean; // true = shown under "Earlier work"
}

export const ventures: Venture[] = [
  {
    name: 'Spruce Insight Consulting',
    role: 'Co-founder',
    image: '/ventures/spruce.jpg',
    imageBg: '#e6efe8',
    logo: '/ventures/spruce-logo.png',
    links: [
      { icon: 'website', label: 'Website', href: 'https://spruceinsight.com/' },
      { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/spruce-insight-consulting' },
    ],
  },
  {
    name: 'ZOOZ Drinks',
    role: 'Strategic Advisor',
    image: '/ventures/zooz.jpg',
    logo: '/ventures/zooz-logo.jpg',
    links: [
      { icon: 'website', label: 'Website', href: 'https://www.zoozdrinks.com/' },
      { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/zoozdrinks' },
      { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/zoozdrink' },
    ],
  },
  {
    name: 'Sunflower Gardens',
    role: 'Founder',
    image: '/ventures/sunflower.jpg', // finished fence job
    imagePos: 'center 30%',
    logo: '/ventures/sunflower-logo.svg',
    links: [
      { icon: 'website', label: 'Website', href: 'https://sunflower-gardens.co.uk/' },
      { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596430593709' },
    ],
  },
  {
    name: 'Exante Data',
    role: 'Director of FlowPro',
    image: '/ventures/exante.jpg',
    logo: '/ventures/exante-logo.png',
    links: [{ icon: 'website', label: 'Website', href: 'https://exantedata.com/' }],
    past: true,
  },
  {
    name: 'The Greensman',
    role: 'Helped Freddy grow',
    image: '/ventures/greensman.jpg',
    logo: '/ventures/greensman-logo.png',
    links: [{ icon: 'website', label: 'Website', href: 'https://thegreensmanlandscaping.co.uk/' }],
    past: true,
  },
];
