import heroRibbonImg from '@/assets/hero-ribbon.jpg';
import studioSculptureImg from '@/assets/studio-sculpture.jpg';

export type ServiceIconKey =
  | 'compass'
  | 'layers'
  | 'code'
  | 'trending'
  | 'sparkles'
  | 'play';

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  icon: ServiceIconKey;
  shortDescription: string;
  heroImage: string;
  overview: string;
  offerings: string[];
  process: { phase: string; title: string; description: string }[];
  benefits: string[];
  deliverables: string[];
  tools: string[];
  relatedProjectSlugs: string[];
}

export const services: ServiceItem[] = [
  {
    id: 's-01',
    slug: 'brand-strategy',
    number: '01',
    title: 'Brand Strategy',
    shortTitle: 'Brand Strategy',
    icon: 'compass',
    shortDescription:
      'Sharp market positioning, verbal identity, and visual systems built to command category authority.',
    heroImage: 'https://images.pexels.com/photos/30810923/pexels-photo-30810923.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    overview:
      'Great design fails without sharp strategic clarity. We partner with founders and leadership teams to define distinctive market positioning, narrative architecture, and cohesive identity systems that stand the test of scale.',
    offerings: [
      'Competitive Landscape & Cultural Audit',
      'Brand Positioning & Value Architecture',
      'Naming, Taglines & Verbal Tone of Voice',
      'Logo Systems, Typography & Color Tokens',
      'Comprehensive Brand Guidelines & Toolkits',
      'Packaging & Tactile Print Direction',
    ],
    process: [
      { phase: 'Week 01–02', title: 'Immersion & Audits', description: 'Stakeholder interviews, customer synthesis, and white-space category mapping.' },
      { phase: 'Week 03–04', title: 'Strategic Territory', description: 'Defining brand archetype, narrative pillars, and unmistakable differentiation.' },
      { phase: 'Week 05–08', title: 'Identity & Codex', description: 'Crafting visual worlds, motion rules, and living digital brand books.' },
    ],
    benefits: [
      'Higher pricing power and immediate category recognition',
      'Unified internal alignment across product, sales, and marketing',
      'Cohesive visual storytelling from pitch decks to packaging',
    ],
    deliverables: [
      'Brand Strategy Manifesto PDF',
      'Primary & Responsive Logo Suite',
      'Custom Typographic & Color System',
      '60-Page Digital Brand Codex',
    ],
    tools: ['Figma', 'Notion', 'Adobe Illustrator', 'Miro', 'Glyphs'],
    relatedProjectSlugs: ['solis-botanicals-identity', 'atelier-koma-ceramics'],
  },
  {
    id: 's-02',
    slug: 'ui-ux-design',
    number: '02',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    icon: 'layers',
    shortDescription:
      'Human-centered interfaces, scalable design systems, and editorial digital flagships engineered for clarity.',
    heroImage: 'https://images.pexels.com/photos/6893378/pexels-photo-6893378.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    overview:
      'We treat every digital interface as a physical craft object. From intricate SaaS workspaces to high-emotion editorial flagships, our UI/UX practice balances intuitive usability with unforgettable aesthetic distinction.',
    offerings: [
      'User Research & Journey Mapping',
      'Information Architecture & Wireframing',
      'High-Fidelity Web & App Interface Design',
      'Multi-Theme Design Systems & Tokens',
      'Interactive Prototyping & Usability Testing',
      'Conversion-Focused E-Commerce UX',
    ],
    process: [
      { phase: 'Phase 01', title: 'Flows & Structure', description: 'Mapping user intent, task completion friction, and clean navigation trees.' },
      { phase: 'Phase 02', title: 'Art Direction & UI', description: 'Establishing typographic hierarchy, grid geometry, and emotional pacing.' },
      { phase: 'Phase 03', title: 'System Handoff', description: 'Delivering tokenized Figma libraries with states, spacing, and motion specs.' },
    ],
    benefits: [
      'Measurable lifts in conversion, retention, and onboarding speed',
      'Zero-ambiguity developer handoff with tokenized components',
      'WCAG-conscious accessibility across desktop and mobile viewports',
    ],
    deliverables: [
      'Interactive Figma Prototypes',
      'Complete Component Design System',
      'Responsive Breakpoint Specifications',
      'Usability & Accessibility Audit Report',
    ],
    tools: ['Figma', 'Framer', 'Maze', 'Linear', 'Contrast'],
    relatedProjectSlugs: ['kinetix-spatial-audio', 'nebulapay-fintech-platform', 'aether-ai-workspace'],
  },
  {
    id: 's-03',
    slug: 'website-development',
    number: '03',
    title: 'Website Development',
    shortTitle: 'Web Development',
    icon: 'code',
    shortDescription:
      'Production-grade React architectures, headless commerce, and fluid 60fps web experiences.',
    heroImage: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    overview:
      'Design only lives when it runs cleanly in the browser. Our engineering team builds ultra-fast, accessible, modular React & TypeScript experiences tuned for Core Web Vitals, SEO, and effortless maintainability.',
    offerings: [
      'Custom React, TypeScript & Vite Engineering',
      'Headless CMS & E-Commerce Frontends',
      'Framer Motion Choreography & Scroll Physics',
      'Technical SEO & Semantic Accessibility',
      'Performance & Core Web Vitals Optimization',
      'Reusable UI Component Architecture',
    ],
    process: [
      { phase: 'Sprint 01', title: 'Architecture & Scaffold', description: 'Setting up clean routing, semantic tokens, and modular component primitives.' },
      { phase: 'Sprint 02', title: 'Interactive Build', description: 'Implementing responsive layouts, state logic, and silky motion curves.' },
      { phase: 'Sprint 03', title: 'QA & Launch', description: 'Cross-browser validation, Lighthouse tuning, and smooth production deployment.' },
    ],
    benefits: [
      'Sub-second page transitions and 95+ Lighthouse performance',
      'Clean, documented codebases easy for internal teams to extend',
      'Zero layout shift across mobile, tablet, and 4K displays',
    ],
    deliverables: [
      'Production-Ready Frontend Repository',
      'Component Documentation & Setup Guide',
      'Automated Build & Deployment Pipeline',
      'Cross-Device QA Sign-Off',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    relatedProjectSlugs: ['monolith-architectural-journal', 'lumina-editorial-commerce'],
  },
  {
    id: 's-04',
    slug: 'digital-marketing',
    number: '04',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    icon: 'trending',
    shortDescription:
      'Full-funnel launch campaigns, creative growth systems, and conversion optimization that compound demand.',
    heroImage: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    overview:
      'Beauty without momentum is a museum piece. Our growth strategists unite editorial storytelling with disciplined performance testing so every impression moves pipeline and brand equity forward.',
    offerings: [
      'Go-To-Market & Product Launch Strategy',
      'Paid Social & Search Creative Systems',
      'Conversion Rate Optimization (CRO)',
      'Editorial Content & Thought Leadership',
      'Landing Page Experimentation Suites',
      'Analytics Attribution & Funnel Audits',
    ],
    process: [
      { phase: 'Step 01', title: 'Funnel Diagnostics', description: 'Pinpointing high-leverage drop-offs and audience resonance angles.' },
      { phase: 'Step 02', title: 'Creative Production', description: 'Launching rapid multi-variant ad hooks and conversion landing flows.' },
      { phase: 'Step 03', title: 'Compound & Scale', description: 'Weekly creative sprints fueled by cohort and ROAS telemetry.' },
    ],
    benefits: [
      'Lower customer acquisition costs through higher creative resonance',
      'Cohesive brand voice across organic, paid, and lifecycle channels',
      'Transparent weekly reporting focused on revenue impact',
    ],
    deliverables: [
      '90-Day Go-To-Market Playbook',
      'Multi-Channel Ad Creative Kit',
      'High-Converting Campaign Microsites',
      'Live KPI & Funnel Scorecard',
    ],
    tools: ['GA4', 'Meta Ads', 'HubSpot', 'Hotjar', 'Figma'],
    relatedProjectSlugs: ['velo-electric-mobility', 'horizon-cloud-growth'],
  },
  {
    id: 's-05',
    slug: 'creative-direction',
    number: '05',
    title: 'Creative Direction',
    shortTitle: 'Creative Direction',
    icon: 'sparkles',
    shortDescription:
      'Campaign photography, 3D art direction, and cohesive visual worlds that turn launches into cultural moments.',
    heroImage: studioSculptureImg,
    overview:
      'We orchestrate the look, mood, and emotional temperature of your brand across photography, film stills, spatial installations, and digital flagships—ensuring every touchpoint feels unmistakably authored.',
    offerings: [
      'Campaign Concepting & Visual Manifestos',
      'Studio Photography & Set Art Direction',
      '3D Sculptural & Abstract Visual Worlds',
      'Editorial Lookbooks & Print Monographs',
      'Talent Casting & Styling Supervision',
      'Cross-Channel Visual Quality Assurance',
    ],
    process: [
      { phase: 'Stage 01', title: 'Visual Territory', description: 'Curating tactile moodboards, lighting grammars, and cultural references.' },
      { phase: 'Stage 02', title: 'Production Lead', description: 'Directing photographers, 3D artists, and stylists on set or in studio.' },
      { phase: 'Stage 03', title: 'Post & Rollout', description: 'Color grading, typography lockups, and multi-format campaign delivery.' },
    ],
    benefits: [
      'Bespoke imagery that replaces generic stock visuals forever',
      'Editorial distinction worthy of global design press',
      'Unified aesthetic across physical and digital activations',
    ],
    deliverables: [
      'Campaign Visual Treatment Deck',
      'Art-Directed Photo & 3D Asset Library',
      'Lookbook & Press Kit Layouts',
      'Post-Production Color Standards',
    ],
    tools: ['Cinema 4D', 'Blender', 'Capture One', 'Photoshop', 'Figma'],
    relatedProjectSlugs: ['maison-noir-editorial-campaign', 'pulse-cultural-festival'],
  },
  {
    id: 's-06',
    slug: 'motion-design',
    number: '06',
    title: 'Motion Design',
    shortTitle: 'Motion Design',
    icon: 'play',
    shortDescription:
      'Kinetic typography, product launch films, and tactile UI micro-interactions that bring interfaces alive.',
    heroImage: heroRibbonImg,
    overview:
      'Motion is how digital brands breathe. We craft kinetic identity systems, rhythmic product reels, and subtle browser micro-interactions that guide attention and elevate perceived craft without ever slowing down the user.',
    offerings: [
      'Kinetic Brand & Typography Systems',
      'Product Launch Teasers & UI Reels',
      'Interactive Web Motion & Micro-Interactions',
      '3D Abstract Loops & Hero Centerpieces',
      'Social Motion Templates for Marketing Teams',
      'Reduced-Motion Accessible Fallbacks',
    ],
    process: [
      { phase: 'Stage 01', title: 'Rhythm & Timing', description: 'Defining easing curves, tempo, and visual metaphors matched to brand tone.' },
      { phase: 'Stage 02', title: 'Styleframes & Animatics', description: 'Validating key narrative beats before full 3D or code production.' },
      { phase: 'Stage 03', title: 'Master & Code Export', description: 'Shipping crisp 4K masters, Lottie/SVG loops, and Framer Motion specs.' },
    ],
    benefits: [
      'Immediate emotional hook in the first 3 seconds of user attention',
      'Tactile UI feedback that makes products feel responsive and alive',
      'Lightweight browser-native motion respectful of accessibility settings',
    ],
    deliverables: [
      'Brand Motion Guidelines & Easing Specs',
      '4K Product Launch Master Reel',
      'Lightweight Web Lottie / Motion Modules',
      'Modular Social Story Motion Kit',
    ],
    tools: ['After Effects', 'Framer Motion', 'Lottie', 'Rive', 'Blender'],
    relatedProjectSlugs: ['pulse-cultural-festival', 'velo-electric-mobility'],
  },
];

export const technologyStack = [
  'React 19',
  'TypeScript',
  'Tailwind CSS',
  'Framer Motion',
  'Figma Systems',
  'Vite',
  'WebGL / Three.js',
  'Cinema 4D',
  'After Effects',
  'Headless CMS',
  'Vercel Edge',
  'WCAG AA Craft',
];
