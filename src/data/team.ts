export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  department: string;
  portrait: string;
  bio: string;
  philosophy: string;
  skills: string[];
  expertise: string[];
  location: string;
  experience: string;
  socials: {
    linkedin?: string;
    dribbble?: string;
    x?: string;
    instagram?: string;
  };
  selectedProjectSlugs: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: 't-01',
    slug: 'elena-vance',
    name: 'Elena Vance',
    role: 'Founder & Executive Creative Director',
    department: 'Direction',
    portrait: 'https://images.pexels.com/photos/20022691/pexels-photo-20022691.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    bio: 'Elena founded AgencyX after a decade leading brand transformations across New York and Zurich. Her work sits at the intersection of architectural restraint and bold cultural storytelling.',
    philosophy: 'Clarity is the highest form of luxury. Strip away everything decorative until only conviction remains.',
    skills: ['Brand Architecture', 'Creative Direction', 'Editorial Systems', 'Executive Advisory'],
    expertise: ['Luxury Positioning', 'Design Leadership', 'Campaign Storytelling'],
    location: 'New York',
    experience: '12 Years',
    socials: {
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com',
      x: 'https://x.com',
    },
    selectedProjectSlugs: ['solis-botanicals-identity', 'maison-noir-editorial-campaign', 'lumina-editorial-commerce'],
  },
  {
    id: 't-02',
    slug: 'marcus-okafor',
    name: 'Marcus Okafor',
    role: 'Partner & Head of Strategy',
    department: 'Strategy',
    portrait: 'https://images.pexels.com/photos/41238152/pexels-photo-41238152.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    bio: 'Marcus translates messy market dynamics into unmistakable brand positioning and category-defining go-to-market roadmaps for venture-backed and global heritage brands.',
    philosophy: 'Design without commercial tension is decoration; strategy gives craft its sharpest edge.',
    skills: ['Market Positioning', 'Category Design', 'Go-To-Market', 'Audience Research'],
    expertise: ['Fintech & SaaS', 'Consumer Launches', 'Verbal Identity'],
    location: 'London',
    experience: '10 Years',
    socials: {
      linkedin: 'https://linkedin.com',
      x: 'https://x.com',
    },
    selectedProjectSlugs: ['nebulapay-fintech-platform', 'velo-electric-mobility', 'horizon-cloud-growth'],
  },
  {
    id: 't-03',
    slug: 'sora-takahashi',
    name: 'Sora Takahashi',
    role: 'Design Director — UI/UX Systems',
    department: 'Product Design',
    portrait: 'https://images.pexels.com/photos/36593090/pexels-photo-36593090.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    bio: 'Sora leads product interfaces and multi-brand design token architectures. Obsessed with typographic hierarchy and micro-usability, she makes complex software feel effortless.',
    philosophy: 'The finest interface disappears into pure intention—calm, tactile, and immediately legible.',
    skills: ['Design Systems', 'Figma Tokens', 'UX Architecture', 'Prototyping'],
    expertise: ['Enterprise UX', 'E-Commerce Flows', 'Accessibility'],
    location: 'New York',
    experience: '9 Years',
    socials: {
      dribbble: 'https://dribbble.com',
      linkedin: 'https://linkedin.com',
      x: 'https://x.com',
    },
    selectedProjectSlugs: ['kinetix-spatial-audio', 'aether-ai-workspace', 'nebulapay-fintech-platform'],
  },
  {
    id: 't-04',
    slug: 'julian-bergman',
    name: 'Julian Bergman',
    role: 'Principal Frontend Architect',
    department: 'Engineering',
    portrait: 'https://images.pexels.com/photos/36687799/pexels-photo-36687799.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    bio: 'Julian bridges editorial ambition and rock-solid web engineering. He leads our React, TypeScript, and motion engineering standards to hit consistent sub-second load times.',
    philosophy: 'Performance is a design material. Sixty frames per second is non-negotiable.',
    skills: ['React & TypeScript', 'Web Performance', 'Motion Engineering', 'Headless Commerce'],
    expertise: ['Frontend Architecture', 'Design Token Tooling', 'Technical SEO'],
    location: 'Berlin / Remote',
    experience: '11 Years',
    socials: {
      linkedin: 'https://linkedin.com',
      x: 'https://x.com',
    },
    selectedProjectSlugs: ['monolith-architectural-journal', 'lumina-editorial-commerce', 'aether-ai-workspace'],
  },
  {
    id: 't-05',
    slug: 'amara-diallo',
    name: 'Amara Diallo',
    role: 'Senior Art Director',
    department: 'Direction',
    portrait: 'https://images.pexels.com/photos/12562546/pexels-photo-12562546.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    bio: 'Amara directs photography, tactile packaging, and cultural campaigns. Her aesthetic blends sculpted light, human warmth, and sharp contemporary graphic composition.',
    philosophy: 'Every frame should carry enough tension to stop a thumb mid-scroll.',
    skills: ['Set Direction', 'Editorial Layout', 'Packaging', 'Color Grading'],
    expertise: ['Fashion & Beauty', 'Cultural Festivals', 'Print Monographs'],
    location: 'London',
    experience: '7 Years',
    socials: {
      instagram: 'https://instagram.com',
      dribbble: 'https://dribbble.com',
    },
    selectedProjectSlugs: ['maison-noir-editorial-campaign', 'solis-botanicals-identity', 'pulse-cultural-festival'],
  },
  {
    id: 't-06',
    slug: 'theo-keller',
    name: 'Theo Keller',
    role: 'Lead Motion & 3D Designer',
    department: 'Motion',
    portrait: 'https://images.pexels.com/photos/39239348/pexels-photo-39239348.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    bio: 'Theo crafts kinetic typography, procedural 3D sculptures, and rhythmic launch films that define AgencyX hero compositions and product reveals.',
    philosophy: 'Motion reveals character. A single easing curve can tell you whether a brand whispers or commands.',
    skills: ['Cinema 4D', 'After Effects', 'Framer Motion', '3D Lighting'],
    expertise: ['Product Reveals', 'Kinetic Identity', 'WebGL Shaders'],
    location: 'New York',
    experience: '8 Years',
    socials: {
      dribbble: 'https://dribbble.com',
      instagram: 'https://instagram.com',
    },
    selectedProjectSlugs: ['velo-electric-mobility', 'kinetix-spatial-audio', 'pulse-cultural-festival'],
  },
  {
    id: 't-07',
    slug: 'nadia-benali',
    name: 'Nadia Benali',
    role: 'Growth & Performance Lead',
    department: 'Marketing',
    portrait: 'https://images.pexels.com/photos/36623225/pexels-photo-36623225.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    bio: 'Nadia connects creative brilliance with measurable revenue growth, running full-funnel acquisition experiments and conversion audits across North America and Europe.',
    philosophy: 'Great creative lowers acquisition cost; great analytics multiplies creative courage.',
    skills: ['Growth Strategy', 'CRO', 'Paid Acquisition', 'Attribution'],
    expertise: ['B2B SaaS Growth', 'D2C Scaling', 'Launch Analytics'],
    location: 'London',
    experience: '8 Years',
    socials: {
      linkedin: 'https://linkedin.com',
      x: 'https://x.com',
    },
    selectedProjectSlugs: ['horizon-cloud-growth', 'velo-electric-mobility', 'solis-botanicals-identity'],
  },
  {
    id: 't-08',
    slug: 'raphael-costa',
    name: 'Raphael Costa',
    role: 'Senior Brand & Type Designer',
    department: 'Branding',
    portrait: 'https://images.pexels.com/photos/6583366/pexels-photo-6583366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    bio: 'Raphael specializes in bespoke wordmarks, Swiss grid systems, and tactile print specifications that help challenger brands look iconic from day one.',
    philosophy: 'Typography is the voice of an organization made visible in space.',
    skills: ['Custom Wordmarks', 'Type Design', 'Editorial Grids', 'Print Production'],
    expertise: ['Architectural Branding', 'Object & Craft Houses', 'Identity Toolkits'],
    location: 'New York',
    experience: '9 Years',
    socials: {
      dribbble: 'https://dribbble.com',
      instagram: 'https://instagram.com',
    },
    selectedProjectSlugs: ['atelier-koma-ceramics', 'forma-architectural-studio', 'monolith-architectural-journal'],
  },
];
