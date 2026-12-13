import heroRibbonImg from '@/assets/hero-ribbon.jpg';
import studioSculptureImg from '@/assets/studio-sculpture.jpg';

export type BlogCategory = 'Strategy' | 'Design' | 'Engineering' | 'Culture' | 'Motion';

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  quote?: string;
  image?: {
    url: string;
    caption: string;
  };
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  authorSlug: string;
  date: string;
  readTime: string;
  featured: boolean;
  featuredImage: string;
  sections: ArticleSection[];
}

export const blogCategories: ('All' | BlogCategory)[] = [
  'All',
  'Strategy',
  'Design',
  'Engineering',
  'Motion',
  'Culture',
];

export const blogArticles: BlogArticle[] = [
  {
    id: 'b-01',
    slug: 'typography-as-architecture-in-digital-flagships',
    title: 'Typography as Architecture: Why Scale Dictates Brand Authority',
    category: 'Design',
    excerpt:
      'Why oversized display grotesks, deliberate negative space, and structural hairlines outperform decorative UI chrome in modern brand flagships.',
    authorSlug: 'elena-vance',
    date: 'March 14, 2025',
    readTime: '6 min read',
    featured: true,
    featuredImage: 'https://images.pexels.com/photos/3188582/pexels-photo-3188582.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    sections: [
      {
        id: 'spatial-weight',
        heading: '01. Spatial Weight Before Ornament',
        paragraphs: [
          'Walk into a brutalist museum and you immediately feel scale before noticing a single placard. Digital flagships operate under the exact same psychological law: proportion communicates authority faster than copy ever could.',
          'When creative agencies abandon timid 36px headings for confident display scales anchored against disciplined micro-metadata, users instinctively slow down and read with intention.',
        ],
        quote: 'Oversized typography is not about shouting—it is about establishing architectural gravity.',
      },
      {
        id: 'rhythm-and-contrast',
        heading: '02. Contrast Between Hero & Metadata',
        paragraphs: [
          'Large display type only works when paired with whisper-quiet supporting typography. By tightening tracking on Space Grotesk headlines while leaving generous air around 12px uppercase eyebrows, the eye locks onto a clear editorial hierarchy.',
        ],
        image: {
          url: 'https://images.pexels.com/photos/14343553/pexels-photo-14343553.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
          caption: 'Rhythmic concrete geometry mirrors disciplined Swiss grid proportions.',
        },
      },
      {
        id: 'dual-mode-legibility',
        heading: '03. Designing for Both Obsidian & Paper Modes',
        paragraphs: [
          'True typographic systems survive inversion. Testing letterforms in both deep #090909 obsidian darkness and warm #F5F3EF gallery paper ensures optical weights never feel washed out or overly harsh.',
        ],
      },
    ],
  },
  {
    id: 'b-02',
    slug: 'anti-generic-brand-strategy-2025',
    title: 'Escaping the SaaS Sameness Trap Through Category Tension',
    category: 'Strategy',
    excerpt:
      'How ambitious B2B and consumer founders break away from safe, indistinguishable templates by sharpening their point of view.',
    authorSlug: 'marcus-okafor',
    date: 'March 02, 2025',
    readTime: '7 min read',
    featured: false,
    featuredImage: 'https://images.pexels.com/photos/6476257/pexels-photo-6476257.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    sections: [
      {
        id: 'cost-of-blending-in',
        heading: '01. The Hidden Tax of Looking Familiar',
        paragraphs: [
          'Every week, dozens of well-funded startups launch with identical isometric blobs, safe blue palettes, and interchangeable headlines promising to supercharge workflows.',
          'Familiarity feels safe in boardrooms, yet in-market it triggers immediate banner blindness and forces companies to compete purely on price or ad spend.',
        ],
      },
      {
        id: 'finding-tension',
        image: {
          url: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
          caption: 'Strategy sprints compress months of debate into a single focused room.',
        },
        heading: '02. Cultivating Productive Tension',
        paragraphs: [
          'Great positioning picks a clear enemy—not a competitor, but an outdated industry habit. Whether championing sub-second speed in bloated fintech or tactile craft in sterile beauty, sharp tension magnetizes your ideal buyers.',
        ],
        quote: 'If nobody disagrees with your positioning statement, it probably says nothing at all.',
      },
    ],
  },
  {
    id: 'b-03',
    slug: 'motion-choreography-at-60fps',
    title: 'Choreographing Motion That Respects Attention & Accessibility',
    category: 'Motion',
    excerpt:
      'A practical guide to spring physics, scroll reveals, and reduced-motion discipline inside React and Framer Motion production apps.',
    authorSlug: 'theo-keller',
    date: 'February 21, 2025',
    readTime: '5 min read',
    featured: false,
    featuredImage: heroRibbonImg,
    sections: [
      {
        id: 'purpose-over-spectacle',
        heading: '01. Motion as Spatial Continuity',
        paragraphs: [
          'Every transition in a digital product should answer one question: where did this element come from, and where is it going? Arbitrary bounces erode perceived luxury.',
          'At AgencyX, we lean on fast-out, slow-settle cubic curves that feel weighted like brushed metal rather than elastic rubber.',
        ],
      },
      {
        id: 'reduced-motion',
        image: {
          url: 'https://images.pexels.com/photos/27141309/pexels-photo-27141309.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
          caption: 'Motion tokens are documented next to their reduced-motion fallbacks.',
        },
        heading: '02. Accessibility Is Non-Negotiable',
        paragraphs: [
          'Roughly a third of visitors benefit from calmer spatial transitions. Wrapping motion primitives around prefers-reduced-motion ensures inclusive ergonomics without sacrificing brand elegance.',
        ],
      },
    ],
  },
  {
    id: 'b-04',
    slug: 'token-driven-react-design-systems',
    title: 'Building Dual-Theme Design Systems That Scale Without Bloat',
    category: 'Engineering',
    excerpt:
      'How semantic CSS variables paired with Tailwind v4 and TypeScript eliminate dark-mode regressions across multi-page platforms.',
    authorSlug: 'julian-bergman',
    date: 'February 11, 2025',
    readTime: '8 min read',
    featured: false,
    featuredImage: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    sections: [
      {
        id: 'semantic-surface-tokens',
        heading: '01. Surface Roles Over Raw Hex Codes',
        paragraphs: [
          'Hardcoding dark:#141414 on every card rapidly becomes fragile. Instead, mapping surface elevation tokens (--bg-primary, --bg-surface, --bg-elevated) lets components inherit theme state automatically.',
        ],
      },
      {
        id: 'zero-layout-shift',
        image: {
          url: 'https://images.pexels.com/photos/6893378/pexels-photo-6893378.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
          caption: 'Semantic tokens keep dark and light themes in perfect lockstep.',
        },
        heading: '02. Instant Theme Hydration',
        paragraphs: [
          'Synchronizing theme state cleanly with localStorage and root class toggling prevents jarring white flashes on initial load.',
        ],
      },
    ],
  },
  {
    id: 'b-05',
    slug: 'art-direction-on-a-founder-budget',
    title: 'Directing Sculptural Campaign Photography Without Hollywood Budgets',
    category: 'Design',
    excerpt:
      'Practical lighting recipes, tactile prop selection, and shadow discipline that make boutique shoots look iconic.',
    authorSlug: 'amara-diallo',
    date: 'January 29, 2025',
    readTime: '6 min read',
    featured: false,
    featuredImage: 'https://images.pexels.com/photos/36339062/pexels-photo-36339062.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    sections: [
      {
        id: 'light-and-shadow',
        heading: '01. Shadow Is Half the Composition',
        paragraphs: [
          'Beginners light everything flatly; directors carve form with negative fill and hard directional beams. Dramatic shadow contrast immediately adds editorial depth.',
        ],
      },
      {
        id: 'material-honesty',
        image: {
          url: 'https://images.pexels.com/photos/30075353/pexels-photo-30075353.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
          caption: 'Raw material plus hard shadow beats CGI polish every time.',
        },
        heading: '02. Real Materials Beat CGI Clutter',
        paragraphs: [
          'Raw travertine, brushed aluminum, and unbleached linen catch light with micro-imperfections viewers subconsciously trust.',
        ],
      },
    ],
  },
  {
    id: 'b-06',
    slug: 'why-high-craft-lowers-acquisition-cost',
    title: 'The Quiet Economics of Brand Craft in Paid Acquisition',
    category: 'Strategy',
    excerpt:
      'Why investing in cohesive visual storytelling routinely beats endless micro-tweaks to ad bidding algorithms.',
    authorSlug: 'nadia-benali',
    date: 'January 18, 2025',
    readTime: '5 min read',
    featured: false,
    featuredImage: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    sections: [
      {
        id: 'creative-is-the-targeting',
        heading: '01. Creative Is the New Targeting',
        paragraphs: [
          'Modern ad platforms optimize delivery automatically, leaving creative distinction as the single biggest lever for thumb-stop rate and conversion velocity.',
        ],
      },
      {
        id: 'landing-continuity',
        heading: '02. Scent-Trail Continuity',
        paragraphs: [
          'When a high-craft campaign ad lands visitors on a disjointed generic page, trust evaporates in milliseconds. Full-journey visual continuity protects ROAS.',
        ],
      },
    ],
  },
  {
    id: 'b-07',
    slug: 'tactile-packaging-in-digital-first-era',
    title: 'Why Tactile Packaging Matters More Than Ever to Digital Native Brands',
    category: 'Design',
    excerpt:
      'Unboxing is the only moment your entire brand occupies 100% of a customer’s physical attention.',
    authorSlug: 'raphael-costa',
    date: 'January 07, 2025',
    readTime: '5 min read',
    featured: false,
    featuredImage: 'https://images.pexels.com/photos/30075353/pexels-photo-30075353.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    sections: [
      {
        id: 'first-physical-handshake',
        heading: '01. The Physical Handshake',
        paragraphs: [
          'Paper weight, deboss depth, and subtle ink contrast carry subconscious cues of care that no pixel can replicate.',
        ],
      },
    ],
  },
  {
    id: 'b-08',
    slug: 'remote-studio-rituals-that-spark-originality',
    title: 'Inside Our Critique Rituals: Keeping Standards High Across Time Zones',
    category: 'Culture',
    excerpt:
      'How AgencyX runs weekly open pin-ups, visual research libraries, and calm asynchronous deep-work blocks.',
    authorSlug: 'elena-vance',
    date: 'December 19, 2024',
    readTime: '4 min read',
    featured: false,
    featuredImage: 'https://images.pexels.com/photos/39190569/pexels-photo-39190569.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    sections: [
      {
        id: 'calm-creativity',
        image: {
          url: 'https://images.pexels.com/photos/23496662/pexels-photo-23496662.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
          caption: 'Open pin-ups keep standards high without constant meetings.',
        },
        heading: '01. Protecting Deep Craft Hours',
        paragraphs: [
          'Original ideas rarely survive back-to-back status calls. Our studio keeps mornings meeting-free so designers and engineers enter genuine flow.',
        ],
      },
    ],
  },
  {
    id: 'b-09',
    slug: 'accessibility-without-sacrificing-avant-garde-design',
    title: 'High-Contrast Avant-Garde: Proving Accessibility Elevates Aesthetics',
    category: 'Engineering',
    excerpt:
      'Debunking the myth that WCAG contrast ratios and keyboard focus states limit expressive creative direction.',
    authorSlug: 'sora-takahashi',
    date: 'December 05, 2024',
    readTime: '6 min read',
    featured: false,
    featuredImage: 'https://images.pexels.com/photos/6893378/pexels-photo-6893378.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    sections: [
      {
        id: 'constraint-breeds-clarity',
        heading: '01. Constraints Sharpen Editorial Grids',
        paragraphs: [
          'Ultra-light grey text on white is not minimalism—it is laziness. True Swiss editorial design embraces razor-sharp black-on-bone contrast.',
        ],
      },
    ],
  },
  {
    id: 'b-10',
    slug: '3d-light-studies-for-product-launches',
    title: 'Using Abstract 3D Light Studies to Anchor Hardware Storylines',
    category: 'Motion',
    excerpt:
      'How non-literal sculptural renders communicate invisible product benefits like acoustic warmth or compute speed.',
    authorSlug: 'theo-keller',
    date: 'November 22, 2024',
    readTime: '5 min read',
    featured: false,
    featuredImage: studioSculptureImg,
    sections: [
      {
        id: 'visualizing-the-invisible',
        heading: '01. Visualizing What Cannot Be Photographed',
        paragraphs: [
          'You cannot photograph low latency or spatial sound dispersion directly—abstract light refraction gives engineering magic an emotional body.',
        ],
      },
    ],
  },
  {
    id: 'b-11',
    slug: 'editorial-case-studies-that-win-enterprise-trust',
    title: 'How to Structure Agency Case Studies That Actually Win Commissions',
    category: 'Strategy',
    excerpt:
      'Moving past pretty Dribbble shots to articulate commercial tension, process rigor, and verified client outcomes.',
    authorSlug: 'marcus-okafor',
    date: 'November 08, 2024',
    readTime: '6 min read',
    featured: false,
    featuredImage: 'https://images.pexels.com/photos/6614835/pexels-photo-6614835.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    sections: [
      {
        id: 'buyers-want-thinking',
        image: {
          url: 'https://images.pexels.com/photos/9616964/pexels-photo-9616964.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
          caption: 'Show the sketchbook before the final render.',
        },
        heading: '01. Buyers Hire Judgment, Not Just Pixels',
        paragraphs: [
          'Senior stakeholders scan for how you framed the business problem before admiring final mockups. Lead with strategic clarity.',
        ],
      },
    ],
  },
  {
    id: 'b-12',
    slug: 'sound-and-rhythm-in-interactive-web',
    title: 'Micro-Pacing: The Secret Rhythm Behind Memorable Scroll Experiences',
    category: 'Culture',
    excerpt:
      'Why alternating dense architectural grids with quiet full-bleed pauses keeps visitors exploring until the footer.',
    authorSlug: 'sora-takahashi',
    date: 'October 25, 2024',
    readTime: '4 min read',
    featured: false,
    featuredImage: 'https://images.pexels.com/photos/6939225/pexels-photo-6939225.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    sections: [
      {
        id: 'editorial-cadence',
        heading: '01. Pacing Like a Feature Film',
        paragraphs: [
          'If every section screams at 100% intensity, nothing feels monumental. Quiet negative space gives your boldest moments room to resonate.',
        ],
      },
    ],
  },
];
