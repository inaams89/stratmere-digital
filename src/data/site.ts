// Central business details. Replace bracketed placeholders when known.
// Any value still in [BRACKETS] is treated as a placeholder and left out of schema.
export const site = {
  name: 'Stratmere Digital',
  legalName: 'Stratmere Digital Ltd',
  url: 'https://www.stratmeredigital.co.uk',
  email: 'contact@stratmeredigital.co.uk',
  phone: '[PHONE]',
  address: '66 Brideoak Street',
  postcode: 'M8 0AB',
  locality: 'Manchester',
  region: 'Greater Manchester',
  country: 'GB',
  areaServed: 'United Kingdom',
  companyNumber: '[NUMBER]',
  founderName: '[FOUNDER NAME]',
  founderBio: '[FOUNDER BIO]',
  bookingUrl: '[BOOKING LINK]',
  hours: 'Mon–Fri, 9am–5:30pm',
  hoursLong: 'Monday to Friday, 9am to 5:30pm',
  socials: [] as { label: string; href: string }[],
  showTestimonials: false,
  chatbotLive: false,
  footerBlurb:
    'Stratmere Digital builds fast websites, grows your visibility on Google, and automates the busywork with AI, so UK businesses can spend less time on admin and more time with customers.',
};

export const isPlaceholder = (v: string) => /^\[.*\]$/.test(v.trim());
/** True when a value has been filled in (not empty and not a [PLACEHOLDER]). */
export const has = (v?: string) => !!v && !isPlaceholder(v);

export const nav = [
  { label: 'Services', href: '/services' },
  { label: 'AI Automation', href: '/services#automate' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
