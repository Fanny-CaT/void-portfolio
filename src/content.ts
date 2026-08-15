/* ============================================================
   EDIT THIS FILE — every word on the site lives here.
   Anything wrapped in [brackets] is a placeholder waiting
   for you. Swap it and the site updates; no component edits
   needed. Images go in /public/images/ and are referenced
   by path below.
   ============================================================ */

export const site = {
  /* The wordmark drives the intro choreography and the nav logo.
     Any length works — even letters slide in, odd letters drop. */
  wordmark: 'UMAR',
  name: 'Umar',
  role: '[Your title — e.g. Developer & Designer]',
  email: '[you@example.com]',
  location: '[City, Country]',
  availability: '[Open for select collaborations — 2026]',
};

export const statement = {
  /* The opening set piece. Keep it under ~10 words; the accent
     glyph is inserted where you place the & */
  title: 'Living interfaces & autonomous systems, built with care.',
  sub: '[One line about who you are and what you do.]',
};

export type Project = {
  index: string;
  title: string;
  desc: string;
  role: string;
  meta: string;
  year: string;
  img: string;   // '' shows the designed placeholder slot
  link: string;  // '' hides the link
  featured?: boolean;
};

export const projects: Project[] = [
  {
    index: '01',
    title: 'Arabian Fish House',
    desc: 'A high-end hospitality platform — dark, gold-accented dining aesthetic with fluid transitions and a reservation flow built for busy nights.',
    role: '[Your role — e.g. Design & full-stack build]',
    meta: 'React · GSAP · Tailwind v4',
    year: '2024',
    img: '/images/arabian_fish_house.jpg',
    link: '[https://project-url.com]',
    featured: true,
  },
  {
    index: '02',
    title: 'Auvia Mart',
    desc: 'A React 19 storefront that stays fluid under heavy load, batching live WebSocket streams into a calm, responsive interface.',
    role: '[Your role]',
    meta: 'React 19 · GSAP · Firebase',
    year: '2024',
    img: '/images/auvia_mart.jpg',
    link: '',
  },
  {
    index: '03',
    title: 'LeadGen Autonomous',
    desc: 'An autonomous sales engine built on Gemini — a secure async pipeline qualifying five hundred leads a day.',
    role: '[Your role]',
    meta: 'Python · Playwright · SQLite',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2070',
    link: '',
  },
  {
    index: '04',
    title: '[Project title]',
    desc: '[One or two sentences — the problem, what you built, why it mattered.]',
    role: '[Your role]',
    meta: '[Stack · goes · here]',
    year: '[Year]',
    img: '',
    link: '',
  },
];

/* Compact rows at the end of the work section — smaller pieces,
   experiments, contributions. Add as many as you like. */
export const archive = [
  { title: '[Archive project one]', meta: '[Stack]', year: '[Year]', link: '' },
  { title: '[Archive project two]', meta: '[Stack]', year: '[Year]', link: '' },
  { title: '[Archive project three]', meta: '[Stack]', year: '[Year]', link: '' },
];

export const services = [
  {
    title: '[Service one — e.g. Development]',
    desc: '[Two lines on what this covers and who it helps.]',
    items: ['[Deliverable]', '[Deliverable]', '[Deliverable]'],
  },
  {
    title: '[Service two — e.g. Design & Motion]',
    desc: '[Two lines on what this covers.]',
    items: ['[Deliverable]', '[Deliverable]', '[Deliverable]'],
  },
  {
    title: '[Service three — e.g. Automation]',
    desc: '[Two lines on what this covers.]',
    items: ['[Deliverable]', '[Deliverable]', '[Deliverable]'],
  },
];

export const about = {
  pull: 'Every pixel and process earns its place.',
  portrait: '',   // e.g. '/images/portrait.jpg' — empty shows the placeholder slot
  bio: [
    '[First paragraph — who you are, how you work, what you care about.]',
    '[Second paragraph — background, tools, what you want to build next.]',
  ],
  facts: [
    { label: 'Location', value: '[City, Country]' },
    { label: 'Experience', value: '[X years]' },
    { label: 'Focus', value: '[e.g. Web apps, automation]' },
  ],
};

export const experience = [
  { period: '[2024 — Now]', role: '[Role]', place: '[Company / Independent]' },
  { period: '[2022 — 2024]', role: '[Role]', place: '[Company]' },
  { period: '[2020 — 2022]', role: '[Role]', place: '[Company]' },
];

export const socials = [
  { label: 'GitHub', href: '[https://github.com/you]' },
  { label: 'LinkedIn', href: '[https://linkedin.com/in/you]' },
  { label: 'X / Twitter', href: '[https://x.com/you]' },
];
