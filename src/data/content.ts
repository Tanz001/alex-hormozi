// verify against his real site before publishing

export const SITE_LINKS = {
  roadmap: 'https://www.acquisition.com/roadmap', // verify against his real site before publishing
  books: 'https://www.acquisition.com/books', // verify against his real site before publishing
  bookOffers: 'https://www.acquisition.com/books/100m-offers', // verify against his real site before publishing
  bookLeads: 'https://www.acquisition.com/books/100m-leads', // verify against his real site before publishing
  bookMoneyModels: 'https://www.acquisition.com/books/100m-money-models', // verify against his real site before publishing
  training: 'https://www.acquisition.com/training', // verify against his real site before publishing
  podcast: 'https://www.acquisition.com/podcast', // verify against his real site before publishing
  youtube: 'https://www.youtube.com/@AlexHormozi', // verify against his real site before publishing
  acquisition: 'https://www.acquisition.com/firm', // verify against his real site before publishing
  careers: 'https://www.acquisition.com/careers', // verify against his real site before publishing
  skool: 'https://www.skool.com/games', // verify against his real site before publishing
  workshop: 'https://www.acquisition.com/workshop', // verify against his real site before publishing
  contact: 'https://www.acquisition.com/contact', // verify against his real site before publishing
} as const;

export const NAV_LINKS = [
  { label: 'Roadmap', href: '#roadmap-builder' },
  { label: 'Books', href: '#system' },
  { label: 'Free training', href: '#start-free' },
  { label: 'Workshop', href: '#workshop' },
  { label: 'Podcast', href: '#start-free' },
] as const;

export const HERO_BOOKS = [
  {
    id: 'offers',
    title: '$100M Offers',
    placeholder: 'Cover: $100M Offers',
    accent: 'var(--offers)',
    href: SITE_LINKS.bookOffers, // verify against his real site before publishing
    subtitle: 'Make offers so good people feel silly saying no.',
  },
  {
    id: 'leads',
    title: '$100M Leads',
    placeholder: 'Cover: $100M Leads',
    accent: 'var(--leads)',
    href: SITE_LINKS.bookLeads, // verify against his real site before publishing
    subtitle: 'Get strangers to want your thing.',
  },
  {
    id: 'money-models',
    title: '$100M Money Models',
    placeholder: 'Cover: $100M Money Models',
    accent: 'var(--green)',
    href: SITE_LINKS.bookMoneyModels, // verify against his real site before publishing
    subtitle: 'Turn first purchases into profit.',
  },
] as const;

// verify against his real site before publishing
export const PROOF_METRICS = [
  {
    id: 'linkedin',
    prefix: '',
    value: 1.1,
    decimals: 1,
    suffix: 'M+',
    label: 'followers on LinkedIn', // verify against his real site before publishing
  },
  {
    id: 'books',
    prefix: '',
    value: 3,
    decimals: 0,
    suffix: '',
    label: '#1 bestselling books', // verify against his real site before publishing
  },
  {
    id: 'portfolio',
    prefix: '$',
    value: 200,
    decimals: 0,
    suffix: 'M+',
    label: 'a year across the Acquisition.com portfolio', // verify against his real site before publishing
  },
  {
    id: 'roadmap',
    prefix: '',
    value: 1,
    decimals: 0,
    suffix: '',
    label: 'free roadmap', // verify against his real site before publishing
  },
] as const;

export const SYSTEM_STAGES = [
  {
    number: '1',
    id: 'offers',
    title: 'Offers',
    book: '$100M Offers', // verify against his real site before publishing
    copy: 'Make the offer so good that people feel silly saying no.',
    accent: 'var(--offers)',
    href: SITE_LINKS.bookOffers, // verify against his real site before publishing
    coverLabel: 'Cover: $100M Offers',
  },
  {
    number: '2',
    id: 'leads',
    title: 'Leads',
    book: '$100M Leads', // verify against his real site before publishing
    copy: 'Get strangers to want your thing.',
    accent: 'var(--leads)',
    href: SITE_LINKS.bookLeads, // verify against his real site before publishing
    coverLabel: 'Cover: $100M Leads',
  },
  {
    number: '3',
    id: 'money',
    title: 'Money models',
    book: '$100M Money Models', // verify against his real site before publishing
    copy: 'Turn first purchases into profit.',
    accent: 'var(--green)',
    href: SITE_LINKS.bookMoneyModels, // verify against his real site before publishing
    coverLabel: 'Cover: $100M Money Models',
  },
] as const;

export const ROADMAP_STEPS = [
  {
    key: 'revenue',
    question: 'Current annual revenue',
    options: ['Starting out', 'Under $1M', '$1M to $5M', '$5M to $10M', '$10M+'],
  },
  {
    key: 'businessType',
    question: 'What kind of business do you run?',
    options: ['Local service', 'Agency or B2B', 'Digital or education', 'Software', 'Brick and mortar'],
  },
  {
    key: 'goal',
    question: 'What is your biggest goal right now?',
    options: ['Fix the offer', 'Get more leads', 'Raise cash flow', 'Build the team'],
  },
] as const;

export const TESTIMONIAL_PLACEHOLDERS = Array.from({ length: 12 }, (_, idx) => ({
  id: `testimonial-${idx + 1}`,
  text: 'Testimonial placeholder: paste real quote, name and result',
  slot: `Slot ${idx + 1}`,
}));

export const FOOTER_LINKS = [
  { label: 'Books', href: SITE_LINKS.books },
  { label: 'Free training', href: SITE_LINKS.training },
  { label: 'Podcast', href: SITE_LINKS.podcast },
  { label: 'Workshop', href: SITE_LINKS.workshop },
  { label: 'Skool', href: SITE_LINKS.skool },
  { label: 'Careers', href: SITE_LINKS.careers },
  { label: 'Contact', href: SITE_LINKS.contact },
] as const;
