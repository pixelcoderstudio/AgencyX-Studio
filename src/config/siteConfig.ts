export const siteConfig = {
  brandName: 'AgencyX',
  brandMark: 'AX',
  tagline: 'Creative Ideas. Digital Excellence.',
  vendor: 'PixelCoderStudio',
  socialImage:
    'https://images.pexels.com/photos/40284658/pexels-photo-40284658.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
  description:
    'We help ambitious brands grow through strategy, branding, creative design and digital innovation.',
  contact: {
    email: 'hello@agencyx.studio',
    phone: '+1 (212) 555-0194',
    hours: 'Mon – Fri, 09:00 – 18:30 EST',
    studios: [
      {
        city: 'New York',
        address: '458 Mercer Street, Suite 600, SoHo, NY 10013',
        note: 'Flagship Creative HQ (Sample Address)',
      },
      {
        city: 'London',
        address: '24 Redchurch Street, Shoreditch, London E2 7DP',
        note: 'European Strategy & Design Hub (Sample Address)',
      },
    ],
  },
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Work', path: '/work' },
    { label: 'Journal', path: '/journal' },
    { label: 'Contact', path: '/contact' },
  ],
  secondaryLinks: [
    { label: 'Our Team', path: '/team' },
    { label: 'FAQ', path: '/faq' },
  ],
  socials: [
    { label: 'Instagram', href: 'https://instagram.com', handle: '@agencyx.studio' },
    { label: 'Dribbble', href: 'https://dribbble.com', handle: 'agencyx' },
    { label: 'Behance', href: 'https://behance.net', handle: 'agencyxstudio' },
    { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'agencyx-studio' },
    { label: 'X / Twitter', href: 'https://x.com', handle: '@agencyxstudio' },
  ],
  stats: [
    { value: 120, suffix: '+', label: 'Projects Completed', note: 'Illustrative demo figure' },
    { value: 45, suffix: '+', label: 'Happy Clients', note: 'Illustrative demo figure' },
    { value: 12, suffix: '+', label: 'Creative Experts', note: 'Illustrative demo figure' },
    { value: 8, suffix: '+', label: 'Years Experience', note: 'Illustrative demo figure' },
  ],
  awards: [
    { year: '2025', title: 'Site of the Day — Digital Craft', body: 'Awwwards (Demo Award)' },
    { year: '2025', title: 'Best Brand Identity System', body: 'Red Dot Design (Demo Award)' },
    { year: '2024', title: 'FWA of the Month Finalist', body: 'The FWA (Demo Award)' },
    { year: '2024', title: 'Agency Excellence Gold', body: 'CSS Design Awards (Demo Award)' },
  ],
  copyright: `© ${new Date().getFullYear()} AgencyX Studio. A PixelCoderStudio Commercial Template.`,
};
