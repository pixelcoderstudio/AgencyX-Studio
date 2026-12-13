import heroRibbonImg from '@/assets/hero-ribbon.jpg';
import studioSculptureImg from '@/assets/studio-sculpture.jpg';

export type ProjectCategory =
  | 'Branding'
  | 'Web Design'
  | 'Development'
  | 'Marketing'
  | 'Creative';

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: ProjectCategory;
  servicesDelivered: string[];
  year: string;
  featured: boolean;
  thumbnail: string;
  coverImage: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  strategy: string;
  designProcess: { step: string; detail: string }[];
  gallery: { url: string; caption: string }[];
  mockupHighlights: {
    desktopSummary: string;
    mobileSummary: string;
    accentColor: string;
  };
  metrics: ProjectMetric[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export const projectCategories: ('All Projects' | ProjectCategory)[] = [
  'All Projects',
  'Branding',
  'Web Design',
  'Development',
  'Marketing',
  'Creative',
];

export const projects: ProjectItem[] = [
  {
    id: 'p-01',
    slug: 'solis-botanicals-identity',
    title: 'Solis Botanicals',
    client: 'Solis Lab (Demo Client)',
    industry: 'Luxury Skincare & Wellness',
    category: 'Branding',
    servicesDelivered: ['Brand Strategy', 'Visual Identity', 'Packaging Design', 'E-Commerce UI'],
    year: '2025',
    featured: true,
    thumbnail: 'https://images.pexels.com/photos/16038191/pexels-photo-16038191.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    coverImage: 'https://images.pexels.com/photos/36339062/pexels-photo-36339062.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    shortDescription:
      'Refined sculptural packaging and sensory digital flagship for a clinical botanical skincare house.',
    overview:
      'Solis Botanicals approached AgencyX to reposition their clean-science skincare formulations from boutique apothecary into a globally recognizable architectural luxury house.',
    challenge:
      'The luxury skincare market is saturated with muted minimalism. Solis needed tactile distinction that conveyed clinical precision without losing organic warmth.',
    strategy:
      'We crafted a monolithic typographic wordmark paired with warm mineral paper stocks, embossed foil accents, and an unhurried editorial shopping experience.',
    designProcess: [
      { step: 'Brand Architecture', detail: 'Audited 18 global luxury beauty houses and defined the Solar Apothecary positioning matrix.' },
      { step: 'Tactile Packaging', detail: 'Prototyped custom matte glass vessels and structural origami cartons with zero-plastic inserts.' },
      { step: 'Flagship Commerce', detail: 'Designed a calm, guided regimen builder with editorial ingredient storytelling.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/16038191/pexels-photo-16038191.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Primary vessel typography and shadow study' },
      { url: 'https://images.pexels.com/photos/36339062/pexels-photo-36339062.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Pedestal art direction for launch campaign' },
      { url: 'https://images.pexels.com/photos/19147424/pexels-photo-19147424.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Collector box unboxing sequence' },
    ],
    mockupHighlights: {
      desktopSummary: 'Split-screen regimen configurator with macro botanical textures and effortless slide-out bag.',
      mobileSummary: 'Thumb-first swipeable formulation cards with instant refill cadence toggles.',
      accentColor: '#FF7043',
    },
    metrics: [
      { label: 'Conversion Lift', value: '+42%', note: 'Illustrative demo metric' },
      { label: 'Avg. Order Value', value: '$168', note: 'Illustrative demo metric' },
      { label: 'Brand Recall Score', value: '94%', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'AgencyX translated the quiet confidence of our formulations into a visual language customers immediately fall in love with.',
      author: 'Claire Moreau',
      role: 'Founder, Solis Lab (Demo Client)',
    },
  },
  {
    id: 'p-02',
    slug: 'kinetix-spatial-audio',
    title: 'Kinetix Acoustics',
    client: 'Kinetix Audio Inc. (Demo Client)',
    industry: 'Consumer Audio Hardware',
    category: 'Web Design',
    servicesDelivered: ['UI/UX Design', '3D Art Direction', 'Design System', 'Interactive Web'],
    year: '2025',
    featured: true,
    thumbnail: 'https://images.pexels.com/photos/32109641/pexels-photo-32109641.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    coverImage: 'https://images.pexels.com/photos/9962598/pexels-photo-9962598.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    shortDescription:
      'Immersive product launch flagship blending tactile acoustic engineering with kinetic web storytelling.',
    overview:
      'Kinetix Acoustics required a high-impact global launch experience for their flagship studio-grade wireless headphones and spatial audio DAC.',
    challenge:
      'Communicating sub-millisecond acoustic fidelity visually on a screen without overwhelming casual audiophiles with dense spec sheets.',
    strategy:
      'We built a dark-canvas interactive reveal anchored by sculpted lighting photography, real-time soundwave visuals, and bite-sized engineering chapters.',
    designProcess: [
      { step: 'Narrative Storyboarding', detail: 'Mapped user curiosity from silhouette reveal to acoustic driver breakdown.' },
      { step: 'Component Tokens', detail: 'Built a modular dark-mode product UI library across desktop configurators and mobile checkout.' },
      { step: 'Motion Choreography', detail: 'Tuned spring physics and scroll-linked parallax chapters for 60fps fluidity.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/32109641/pexels-photo-32109641.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Industrial color palette: Ceramic White & Signal Orange' },
      { url: 'https://images.pexels.com/photos/26564105/pexels-photo-26564105.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Monochrome anodized hinge detail study' },
      { url: 'https://images.pexels.com/photos/8000550/pexels-photo-8000550.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Charging dock and acoustic chamber showcase' },
    ],
    mockupHighlights: {
      desktopSummary: 'Full-bleed interactive spec scrollytelling with 360 finish selector and studio comparison matrix.',
      mobileSummary: 'Compact floating pre-order bar and swipeable acoustic frequency explainer cards.',
      accentColor: '#9B5CFF',
    },
    metrics: [
      { label: 'Pre-Order Sellout', value: '72 hrs', note: 'Illustrative demo metric' },
      { label: 'Session Engagement', value: '4m 18s', note: 'Illustrative demo metric' },
      { label: 'Checkout Drop-off', value: '-31%', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'Our hardware finally looks as extraordinary online as it sounds in a mastering studio.',
      author: 'Devon Mercer',
      role: 'VP of Product, Kinetix Audio (Demo Client)',
    },
  },
  {
    id: 'p-03',
    slug: 'monolith-architectural-journal',
    title: 'Monolith Civic Archive',
    client: 'Monolith Foundation (Demo Client)',
    industry: 'Architecture & Cultural Archive',
    category: 'Development',
    servicesDelivered: ['Frontend Architecture', 'Editorial CMS UI', 'Interactive Map', 'Performance'],
    year: '2025',
    featured: true,
    thumbnail: 'https://images.pexels.com/photos/3188582/pexels-photo-3188582.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    coverImage: 'https://images.pexels.com/photos/14343553/pexels-photo-14343553.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    shortDescription:
      'Brutalist editorial platform indexing 2,400 modernist concrete landmarks across five continents.',
    overview:
      'The Monolith Foundation needed an enduring digital home to catalog archival blueprints, structural essays, and photographic surveys of 20th-century brutalist architecture.',
    challenge:
      'Balancing ultra-dense archival metadata with museum-grade breathing room and sub-second image filtering.',
    strategy:
      'We engineered a rigid Swiss-grid editorial system with instant client-side taxonomy filters, crisp monochrome photography treatments, and keyboard-first navigation.',
    designProcess: [
      { step: 'Information Architecture', detail: 'Structured multi-faceted filtering by decade, material, architect, and city.' },
      { step: 'Swiss Grid System', detail: 'Established strict 12-column mathematical proportions with asymmetric image crops.' },
      { step: 'Speed Optimization', detail: 'Implemented progressive image hydration and zero-layout-shift skeletons.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/3188582/pexels-photo-3188582.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Primary concrete facade study — Zurich pavilion' },
      { url: 'https://images.pexels.com/photos/14343553/pexels-photo-14343553.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Geometric structural rhythm archive entry' },
      { url: 'https://images.pexels.com/photos/32466569/pexels-photo-32466569.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Monochrome elevation plates' },
    ],
    mockupHighlights: {
      desktopSummary: 'Split index directory with sticky architectural plate preview and instant keyboard search.',
      mobileSummary: 'Editorial card deck with saved reading list and high-contrast blueprint viewer.',
      accentColor: '#9B5CFF',
    },
    metrics: [
      { label: 'Lighthouse Score', value: '99/100', note: 'Illustrative demo metric' },
      { label: 'Archive Queries/Mo', value: '185K', note: 'Illustrative demo metric' },
      { label: 'Reader Retention', value: '+64%', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'A digital monument worthy of the buildings it documents. Fast, austere, and endlessly readable.',
      author: 'Henrik Lindqvist',
      role: 'Curatorial Director, Monolith (Demo Client)',
    },
  },
  {
    id: 'p-04',
    slug: 'nebulapay-fintech-platform',
    title: 'Nebula Treasury OS',
    client: 'Nebula Financial (Demo Client)',
    industry: 'Enterprise Fintech',
    category: 'Development',
    servicesDelivered: ['Product Design', 'React Engineering', 'Design System', 'Data Visualization'],
    year: '2024',
    featured: true,
    thumbnail: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    coverImage: 'https://images.pexels.com/photos/27141307/pexels-photo-27141307.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    shortDescription:
      'Next-generation multi-currency liquidity cockpit and high-trust marketing flagship for global CFOs.',
    overview:
      'Nebula Financial partnered with AgencyX to overhaul both their flagship SaaS marketing experience and their multi-entity treasury workstation UI.',
    challenge:
      'Enterprise finance tools often feel dated and visually noisy. Nebula wanted consumer-grade clarity with institutional precision.',
    strategy:
      'We unified their marketing narrative and product interface under one high-contrast dark obsidian design language accented by electric violet telemetry.',
    designProcess: [
      { step: 'CFO Workflow Discovery', detail: 'Shadowed 14 treasury controllers to eliminate redundant approval clicks.' },
      { step: 'Telemetry Component Kit', detail: 'Built 65+ reusable financial data widgets with WCAG AA contrast guarantees.' },
      { step: 'Interactive Product Tour', detail: 'Embedded live interactive sandboxes directly on the marketing landing flow.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Real-time FX hedging telemetry interface' },
      { url: 'https://images.pexels.com/photos/27141307/pexels-photo-27141307.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Liquidity equalizer and cash-flow forecasting view' },
      { url: 'https://images.pexels.com/photos/27141313/pexels-photo-27141313.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Mobile approval matrix and biometric sign-off' },
    ],
    mockupHighlights: {
      desktopSummary: 'Modular command-center grid with zero-latency currency toggles and keyboard command palette.',
      mobileSummary: 'Instant approval cards and real-time liquidity alerts designed for executive travel.',
      accentColor: '#9B5CFF',
    },
    metrics: [
      { label: 'Enterprise Demos', value: '+118%', note: 'Illustrative demo metric' },
      { label: 'Onboarding Time', value: '-45%', note: 'Illustrative demo metric' },
      { label: 'Design Token Reuse', value: '96%', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'AgencyX raised our brand perception overnight. Enterprise prospects assume we have a 50-person design org.',
      author: 'Arjun Patel',
      role: 'Co-Founder & CEO, Nebula Financial (Demo Client)',
    },
  },
  {
    id: 'p-05',
    slug: 'maison-noir-editorial-campaign',
    title: 'Maison Noir Capsule',
    client: 'Maison Noir Paris (Demo Client)',
    industry: 'Avant-Garde Fashion',
    category: 'Creative',
    servicesDelivered: ['Creative Direction', 'Campaign Film Stills', 'Lookbook Web', 'Motion Design'],
    year: '2025',
    featured: true,
    thumbnail: 'https://images.pexels.com/photos/6939225/pexels-photo-6939225.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    coverImage: 'https://images.pexels.com/photos/6835952/pexels-photo-6835952.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    shortDescription:
      'Nocturnal neon art direction and interactive digital lookbook for a Paris Autumn/Winter capsule.',
    overview:
      'Maison Noir commissioned AgencyX to direct the visual universe and digital lookbook for their limited-edition nocturnal outerwear capsule.',
    challenge:
      'Capturing the kinetic energy of after-hours Paris runway culture in a browser-native editorial format.',
    strategy:
      'We paired high-chroma neon studio lighting with oversized editorial typography and fluid drag-to-explore lookbook galleries.',
    designProcess: [
      { step: 'Mood & Lighting Direction', detail: 'Developed ultraviolet and amber gel lighting specs for on-set photography.' },
      { step: 'Editorial Lookbook UX', detail: 'Designed asymmetric full-bleed spreads that mirror print art magazines.' },
      { step: 'Micro-Interactions', detail: 'Added subtle hover parallax and garment fabric zoom overlays.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/6939225/pexels-photo-6939225.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Key campaign frame — Sculpted leather silhouette' },
      { url: 'https://images.pexels.com/photos/6835952/pexels-photo-6835952.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Dual-talent neon studio editorial' },
      { url: 'https://images.pexels.com/photos/6835294/pexels-photo-6835294.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Ultraviolet beauty & accessory close-up' },
    ],
    mockupHighlights: {
      desktopSummary: 'Horizontal-feel editorial spreads with instant look-to-cart drawer and runway credits.',
      mobileSummary: 'Vertical full-screen story lookbook with tap-to-inspect garment detailing.',
      accentColor: '#FF7043',
    },
    metrics: [
      { label: 'Capsule Sell-Through', value: '98%', note: 'Illustrative demo metric' },
      { label: 'Press Features', value: '24', note: 'Illustrative demo metric' },
      { label: 'Social Reach', value: '3.2M', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'Every pixel felt cinematic. AgencyX understood our Parisian edge without a single cliché.',
      author: 'Camille Laurent',
      role: 'Creative Lead, Maison Noir (Demo Client)',
    },
  },
  {
    id: 'p-06',
    slug: 'velo-electric-mobility',
    title: 'Velo Urban Mobility',
    client: 'Velo Motors Europe (Demo Client)',
    industry: 'Electric Micromobility',
    category: 'Marketing',
    servicesDelivered: ['Launch Strategy', 'Performance Marketing', 'Landing Ecosystem', '3D Visuals'],
    year: '2024',
    featured: true,
    thumbnail: heroRibbonImg,
    coverImage: studioSculptureImg,
    shortDescription:
      'Pan-European omnichannel launch campaign and interactive range calculator for an urban EV brand.',
    overview:
      'Velo Motors prepared to launch their flagship carbon-frame urban e-bike across 12 European capitals and needed cohesive brand-to-performance execution.',
    challenge:
      'Bridging high-fashion industrial design appeal with practical commuter conversion metrics across six languages.',
    strategy:
      'We combined sculpted 3D abstract motion visuals with hyper-localized city range calculators and test-ride booking funnels.',
    designProcess: [
      { step: 'Audience Segmentation', detail: 'Built distinct creative messaging tracks for design commuters and fleet buyers.' },
      { step: 'Conversion Architecture', detail: 'Streamlined city test-ride booking into a 3-step interactive map flow.' },
      { step: 'Motion Ad Suite', detail: 'Delivered 40+ modular motion assets optimized for social and DOOH billboards.' },
    ],
    gallery: [
      { url: heroRibbonImg, caption: 'Kinetic energy signature wave developed for DOOH launch' },
      { url: studioSculptureImg, caption: 'Flagship showroom sculptural installation direction' },
      { url: 'https://images.pexels.com/photos/40284658/pexels-photo-40284658.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Digital out-of-home motion keyframe' },
    ],
    mockupHighlights: {
      desktopSummary: 'Interactive frame size and commute battery simulator with live dealership availability.',
      mobileSummary: 'One-tap Apple/Google Maps test-ride booking and sleek spec accordion.',
      accentColor: '#9B5CFF',
    },
    metrics: [
      { label: 'Test Rides Booked', value: '14,500+', note: 'Illustrative demo metric' },
      { label: 'Paid ROAS', value: '4.8x', note: 'Illustrative demo metric' },
      { label: 'CPA Reduction', value: '-37%', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'Rarely do you find a studio that balances sculptural brand craft with ruthless growth numbers.',
      author: 'Lukas Weber',
      role: 'CMO, Velo Motors (Demo Client)',
    },
  },
  {
    id: 'p-07',
    slug: 'atelier-koma-ceramics',
    title: 'Atelier Koma Objects',
    client: 'Koma Homeware (Demo Client)',
    industry: 'Interior Objects & Craft',
    category: 'Branding',
    servicesDelivered: ['Brand Positioning', 'Art Direction', 'Packaging', 'Editorial Web'],
    year: '2024',
    featured: false,
    thumbnail: 'https://images.pexels.com/photos/30075353/pexels-photo-30075353.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    coverImage: 'https://images.pexels.com/photos/30810923/pexels-photo-30810923.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    shortDescription:
      'Tactile print-inspired identity and calm digital gallery for a Kyoto-meets-Copenhagen object studio.',
    overview:
      'Atelier Koma creates hand-thrown architectural lighting and sculptural vessels. They sought an identity that honored raw material imperfections.',
    challenge:
      'Translating the quiet weight of stoneware and unbleached paper into a fast digital catalog.',
    strategy:
      'Warm bone backgrounds, generous negative space, and shadow-drenched studio photography that lets each object breathe.',
    designProcess: [
      { step: 'Material Library', detail: 'Curated tactile color palettes derived from clay, ash glaze, and raw linen.' },
      { step: 'Typography Pairing', detail: 'Balanced sharp grotesk titles with poetic, unhurried exhibition captions.' },
      { step: 'Gallery Grid', detail: 'Engineered asymmetrical masonry grids that evoke museum exhibition catalogs.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/30075353/pexels-photo-30075353.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Minimalist candle and vessel box study' },
      { url: 'https://images.pexels.com/photos/30810923/pexels-photo-30810923.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Interior monograph & studio staging' },
    ],
    mockupHighlights: {
      desktopSummary: 'Editorial lookbook navigation with hover-to-zoom glaze textures.',
      mobileSummary: 'Clean exhibition scroll with instant trade-account inquiry drawer.',
      accentColor: '#FF7043',
    },
    metrics: [
      { label: 'Trade Inquiries', value: '+85%', note: 'Illustrative demo metric' },
      { label: 'Collector Waitlist', value: '3,400', note: 'Illustrative demo metric' },
      { label: 'Return Visitors', value: '52%', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'Our collectors frequently tell us the website feels like walking into our physical gallery.',
      author: 'Kenji Sato',
      role: 'Creative Director, Atelier Koma (Demo Client)',
    },
  },
  {
    id: 'p-08',
    slug: 'aether-ai-workspace',
    title: 'Aether Synthesis Lab',
    client: 'Aether Systems (Demo Client)',
    industry: 'Generative Design AI',
    category: 'Web Design',
    servicesDelivered: ['UI/UX Design', 'Interactive Canvas', 'Brand Identity', 'Design Tokens'],
    year: '2025',
    featured: false,
    thumbnail: 'https://images.pexels.com/photos/30547584/pexels-photo-30547584.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    coverImage: 'https://images.pexels.com/photos/30547572/pexels-photo-30547572.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    shortDescription:
      'Spatial node-based creative interface and developer-first brand ecosystem for an AI visual engine.',
    overview:
      'Aether Systems builds generative texture synthesis tools for industrial designers and game studios. They needed a brand that felt like a creative instrument, not a generic AI wrapper.',
    challenge:
      'Standing apart from lookalike purple-gradient AI landing pages with authentic, high-craft visual rigor.',
    strategy:
      'We crafted a dark technical editorial system inspired by analog modular synthesizers and precision drafting tables.',
    designProcess: [
      { step: 'Interface Audits', detail: 'Redesigned node graph affordances to cut learning curve for 3D artists.' },
      { step: 'Technical Typography', detail: 'Paired bold geometric display headlines with crisp monospace telemetry.' },
      { step: 'Interactive Playground', detail: 'Designed zero-signup shader previews directly inside the hero viewport.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/30547584/pexels-photo-30547584.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Spatial matrix generative visual system' },
      { url: 'https://images.pexels.com/photos/30547572/pexels-photo-30547572.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Procedural shader node visualization' },
    ],
    mockupHighlights: {
      desktopSummary: 'Live node-canvas preview with dark slate inspectors and keyboard shortcut overlays.',
      mobileSummary: 'Showcase gallery and documentation quick-search tailored for creative directors.',
      accentColor: '#9B5CFF',
    },
    metrics: [
      { label: 'Beta Signups', value: '48,000', note: 'Illustrative demo metric' },
      { label: 'Doc Engagement', value: '6m 05s', note: 'Illustrative demo metric' },
      { label: 'Studio Teams', value: '620+', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'They understood our technical community immediately and turned complex shaders into pure visual poetry.',
      author: 'Maya Lin',
      role: 'Head of Design, Aether Systems (Demo Client)',
    },
  },
  {
    id: 'p-09',
    slug: 'forma-architectural-studio',
    title: 'Forma Studio Monograph',
    client: 'Forma Architects (Demo Client)',
    industry: 'Architecture & Spatial Design',
    category: 'Web Design',
    servicesDelivered: ['Digital Flagship', 'Case Study Architecture', 'Photography Curation', 'Motion'],
    year: '2024',
    featured: false,
    thumbnail: 'https://images.pexels.com/photos/6614835/pexels-photo-6614835.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    coverImage: 'https://images.pexels.com/photos/41473806/pexels-photo-41473806.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    shortDescription:
      'Dual-mode architectural portfolio platform showcasing civic museums, timber pavilions, and urban masterplans.',
    overview:
      'Forma Architects required a restrained yet deeply memorable digital monograph to attract international cultural commissions.',
    challenge:
      'Letting architectural photography take center stage while still signaling progressive digital sophistication.',
    strategy:
      'An expansive horizontal-rhythm project index with subtle grid hairlines, crisp scale metadata, and seamless light/dark mode reading.',
    designProcess: [
      { step: 'Portfolio Curation', detail: 'Edited 15 years of architectural work into 18 flagship narrative monographs.' },
      { step: 'Grid Precision', detail: 'Aligned typography baselines strictly to architectural column proportions.' },
      { step: 'Dual-Theme Polish', detail: 'Tuned both warm gallery paper mode and dark projection-room mode.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/6614835/pexels-photo-6614835.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Scale timber study model on studio table' },
      { url: 'https://images.pexels.com/photos/41473806/pexels-photo-41473806.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Civic plaza staircase photography' },
    ],
    mockupHighlights: {
      desktopSummary: 'Full-width architectural plates paired with expandable blueprint specifications.',
      mobileSummary: 'Clean typographic project index with gesture-friendly gallery carousels.',
      accentColor: '#FF7043',
    },
    metrics: [
      { label: 'RFP Invitations', value: '+74%', note: 'Illustrative demo metric' },
      { label: 'Avg. Pages/Visit', value: '5.4', note: 'Illustrative demo metric' },
      { label: 'Load Speed', value: '0.6s', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'Our new monograph helped us win two international museum shortlists within the first quarter.',
      author: 'Jonas Lindholm',
      role: 'Principal Partner, Forma Architects (Demo Client)',
    },
  },
  {
    id: 'p-10',
    slug: 'pulse-cultural-festival',
    title: 'Pulse Sound & Light',
    client: 'Pulse Festival Berlin (Demo Client)',
    industry: 'Electronic Arts & Culture',
    category: 'Creative',
    servicesDelivered: ['Festival Identity', 'Motion System', 'Interactive Lineup', 'Ticketing UX'],
    year: '2025',
    featured: false,
    thumbnail: 'https://images.pexels.com/photos/18419508/pexels-photo-18419508.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    coverImage: 'https://images.pexels.com/photos/6833853/pexels-photo-6833853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    shortDescription:
      'High-voltage kinetic visual identity and mobile-first stage schedule app for a 4-day audiovisual festival.',
    overview:
      'Pulse brings together 80+ experimental musicians and projection artists in converted Berlin industrial spaces.',
    challenge:
      'Creating an electric cultural brand that scales effortlessly from massive stage LED walls down to low-light mobile timetable screens.',
    strategy:
      'Ultraviolet gradients, high-contrast stencil display typography, and instant personal lineup bookmarking.',
    designProcess: [
      { step: 'Sonic Visual Language', detail: 'Translated spatial frequency curves into modular graphic posters and motion loops.' },
      { step: 'Stage Matrix UX', detail: 'Designed zero-friction day/stage filters usable in dark club environments.' },
      { step: 'Merch & Wristband System', detail: 'Extended the graphic grid across physical passes and capsule apparel.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/18419508/pexels-photo-18419508.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Main hall spatial light geometry' },
      { url: 'https://images.pexels.com/photos/6833853/pexels-photo-6833853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Artist portrait series under ultraviolet rig' },
    ],
    mockupHighlights: {
      desktopSummary: 'Interactive stage matrix with audio preview snippets and instant pass tier selector.',
      mobileSummary: 'Dark-mode schedule pocket guide with real-time stage clash notifications.',
      accentColor: '#9B5CFF',
    },
    metrics: [
      { label: 'Tickets Sold', value: '28,000', note: 'Illustrative demo metric' },
      { label: 'App Adoption', value: '89%', note: 'Illustrative demo metric' },
      { label: 'Merch Revenue', value: '+110%', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'The visual identity became the talk of Berlin before a single synth was even plugged in.',
      author: 'Katja Richter',
      role: 'Festival Producer, Pulse (Demo Client)',
    },
  },
  {
    id: 'p-11',
    slug: 'horizon-cloud-growth',
    title: 'Horizon Cloud Launch',
    client: 'Horizon Infrastructure (Demo Client)',
    industry: 'Developer Cloud & DevOps',
    category: 'Marketing',
    servicesDelivered: ['Go-To-Market', 'Content Engine', 'Conversion Optimization', 'Paid Social'],
    year: '2024',
    featured: false,
    thumbnail: 'https://images.pexels.com/photos/8728288/pexels-photo-8728288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    coverImage: 'https://images.pexels.com/photos/27141309/pexels-photo-27141309.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    shortDescription:
      'Full-funnel developer acquisition campaign and interactive pricing architecture for an edge cloud platform.',
    overview:
      'Horizon Infrastructure needed to break out of a crowded DevOps market and establish immediate technical credibility with CTOs and staff engineers.',
    challenge:
      'Developers distrust fluffy marketing hype. Every claim had to be backed by transparent benchmarks and clean UX.',
    strategy:
      'We stripped away buzzwords in favor of interactive latency benchmarks, sharp editorial storytelling, and developer-friendly documentation pathways.',
    designProcess: [
      { step: 'Developer Messaging', detail: 'Interviewed 22 platform engineers to refine value propositions around cold-start latency.' },
      { step: 'Benchmark Microsite', detail: 'Built interactive region-by-region comparison visuals with zero fluff.' },
      { step: 'Growth Experiments', detail: 'Executed 18 landing page A/B tests across technical search and podcast sponsorships.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/8728288/pexels-photo-8728288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Campaign art direction and engineering team story' },
      { url: 'https://images.pexels.com/photos/27141309/pexels-photo-27141309.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', caption: 'Edge node topology data art' },
    ],
    mockupHighlights: {
      desktopSummary: 'Live CLI snippet switcher paired with transparent usage estimator sliders.',
      mobileSummary: 'Fast developer doc previews and one-tap sandbox invite links.',
      accentColor: '#9B5CFF',
    },
    metrics: [
      { label: 'Qualified Pipeline', value: '+165%', note: 'Illustrative demo metric' },
      { label: 'Trial-to-Paid', value: '24%', note: 'Illustrative demo metric' },
      { label: 'CAC Payback', value: '4.1 mo', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'Finally an agency that speaks fluent engineering without sacrificing visual ambition.',
      author: 'Marcus Vance',
      role: 'VP Growth, Horizon Cloud (Demo Client)',
    },
  },
  {
    id: 'p-12',
    slug: 'lumina-editorial-commerce',
    title: 'Lumina Couture Digital',
    client: 'Lumina Atelier (Demo Client)',
    industry: 'Luxury Fragrance & Apparel',
    category: 'Development',
    servicesDelivered: ['Headless Commerce', 'Custom Animations', 'Accessibility', 'SEO Architecture'],
    year: '2025',
    featured: false,
    thumbnail: 'https://images.pexels.com/photos/34155788/pexels-photo-34155788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    coverImage: 'https://images.pexels.com/photos/16057237/pexels-photo-16057237.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    shortDescription:
      'Bespoke headless storefront uniting sunlit editorial photography with sub-second checkout performance.',
    overview:
      'Lumina Atelier sought to replace a sluggish legacy storefront with a custom React architecture capable of museum-quality storytelling at retail scale.',
    challenge:
      'Delivering rich editorial video and high-res photography globally without compromising mobile core web vitals.',
    strategy:
      'Edge-optimized media grids, subtle magnetic hover transitions, and an ultra-clean persistent shopping drawer.',
    designProcess: [
      { step: 'Core Web Vitals Audit', detail: 'Eliminated 1.4MB of legacy scripts to hit instant first-contentful paint.' },
      { step: 'Editorial Product Pages', detail: 'Combined fragrance note stories with tactile packaging close-ups.' },
      { step: 'Global Localization', detail: 'Architected clean multi-currency pricing and accessible keyboard flows.' },
    ],
    gallery: [
      { url: 'https://images.pexels.com/photos/34155788/pexels-photo-34155788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Sunlit packaging flagship photography' },
      { url: 'https://images.pexels.com/photos/16057237/pexels-photo-16057237.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Textured linen and shadow editorial series' },
    ],
    mockupHighlights: {
      desktopSummary: 'Asymmetric 2-column gallery scroll with sticky fragrance composition breakdown.',
      mobileSummary: 'Gesture-driven image carousel and streamlined Apple Pay-ready bag UI.',
      accentColor: '#FF7043',
    },
    metrics: [
      { label: 'Mobile Speed Index', value: '0.9s', note: 'Illustrative demo metric' },
      { label: 'Revenue Growth', value: '+58%', note: 'Illustrative demo metric' },
      { label: 'Bounce Rate Drop', value: '-29%', note: 'Illustrative demo metric' },
    ],
    testimonial: {
      quote: 'Our online flagship now matches the elegance of our physical boutiques in Paris and Tokyo.',
      author: 'Sébastien Girard',
      role: 'Digital Director, Lumina Atelier (Demo Client)',
    },
  },
];
