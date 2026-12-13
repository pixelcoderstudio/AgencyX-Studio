export type FAQCategory = 'General' | 'Services' | 'Pricing' | 'Process' | 'Support';

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
}

export const faqCategories: ('All' | FAQCategory)[] = [
  'All',
  'General',
  'Services',
  'Pricing',
  'Process',
  'Support',
];

export const faqs: FAQItem[] = [
  {
    id: 'faq-01',
    category: 'General',
    question: 'What types of clients does AgencyX partner with?',
    answer:
      'We collaborate with ambitious seed-to-Series C technology startups, luxury consumer houses, cultural institutions, and forward-thinking enterprise innovation teams globally.',
  },
  {
    id: 'faq-02',
    category: 'General',
    question: 'Where are your studios located and do you work internationally?',
    answer:
      'Our flagship hubs operate in New York and London, with senior engineering and motion talent in Berlin. Over 70% of our partnerships span international time zones seamlessly.',
  },
  {
    id: 'faq-03',
    category: 'Services',
    question: 'Can we engage AgencyX for branding and website development together?',
    answer:
      'Yes—our most impactful engagements unite Brand Strategy, UI/UX Design, Motion Direction, and React Frontend Engineering under one senior pod so nothing gets lost between handoffs.',
  },
  {
    id: 'faq-04',
    category: 'Services',
    question: 'Do you build custom React applications or work with headless CMS platforms?',
    answer:
      'We specialize in custom React, TypeScript, Tailwind CSS, and Framer Motion frontends that pair cleanly with Sanity, Contentful, Shopify Hydrogen, or static editorial workflows.',
  },
  {
    id: 'faq-05',
    category: 'Pricing',
    question: 'What is the typical investment range for a full studio engagement?',
    answer:
      'Focused brand sprint or flagship landing systems start around $15k–$25k (illustrative demo range), while multi-discipline rebrands, custom design systems, and full web flagships typically range between $35k and $95k+.',
  },
  {
    id: 'faq-06',
    category: 'Pricing',
    question: 'How are milestone payments structured?',
    answer:
      'Projects are generally divided into 3 clear milestones: 40% upon kickoff reservation, 30% at design system approval, and 30% prior to production launch.',
  },
  {
    id: 'faq-07',
    category: 'Process',
    question: 'What does your four-step creative process look like?',
    answer:
      'Every commission follows Discover (audits & stakeholder alignment), Strategize (positioning & UX architecture), Create (visual craft, motion & code), and Launch (QA, performance tuning & rollout).',
  },
  {
    id: 'faq-08',
    category: 'Process',
    question: 'How long does an average flagship website or rebrand take?',
    answer:
      'A focused digital flagship takes 5–8 weeks from kickoff to launch. Comprehensive brand identity plus multi-page web platform engagements typically span 8–14 weeks.',
  },
  {
    id: 'faq-09',
    category: 'Support',
    question: 'Do you offer post-launch retainers and design evolution?',
    answer:
      'Yes. Following launch, many partners retain our studio on a quarterly sprint cadence for new product campaigns, conversion experiments, and design system expansion.',
  },
  {
    id: 'faq-10',
    category: 'Support',
    question: 'Do we receive full ownership of source files and code upon completion?',
    answer:
      '100%. Once final milestone settlement clears, your team receives full IP ownership of Figma files, brand assets, custom typography licenses (as scoped), and the Git repository.',
  },
];
