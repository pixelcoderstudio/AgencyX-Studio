import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { faqCategories, faqs, FAQCategory } from '@/data/faqs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { PageHero } from '@/components/PageHero';
import { FAQAccordion } from '@/components/FAQAccordion';
import { CTASection } from '@/components/CTASection';

export const FAQPage: React.FC = () => {
  useDocumentTitle(
    'Frequently Asked Questions',
    'Find clear answers about AgencyX services, pricing models, project timelines, creative process, and post-launch support.'
  );
  const [activeCategory, setActiveCategory] = useState<'All' | FAQCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    return faqs.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <PageTransition>
      {/* FAQ Hero */}
      <PageHero
        eyebrow="Studio Knowledge Base" title="Questions, answered with" highlight="clarity." description="Everything you need to know about partnering with AgencyX—from kickoff process and pricing structure to code ownership." ghostWord="FAQ" align="center"
      >
        {/* Search Input */}
          <div className="mx-auto max-w-xl pt-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-theme-muted" />
              <label htmlFor="faq-search" className="sr-only">
                Search questions
              </label>
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics like pricing, React, timeline, ownership..."
                className="w-full rounded-full border border-theme-strong bg-theme-surface pl-13 pr-6 py-4 text-sm sm:text-base text-theme-primary placeholder:text-theme-muted focus:border-[#9B5CFF] focus:outline-none shadow-sm"
              />
            </div>
          </div>
      </PageHero>

      {/* Category Tabs & Accordion */}
      <section className="py-16 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Tabs */}
          <div
            className="flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="FAQ categories"
          >
            {faqCategories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  data-cursor="hover"
                  className={`rounded-full px-5 py-2.5 font-display text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#8A4EF7] text-white shadow-[0_0_20px_rgba(155,92,255,0.28)]'
                      : 'border border-theme-strong bg-theme-surface text-theme-secondary hover:border-[#9B5CFF] hover:text-theme-primary'
                  }`}
                >
                  {cat === 'All' ? 'All Topics' : `${cat} Questions`}
                </button>
              );
            })}
          </div>

          <FAQAccordion items={filteredFaqs} />
        </div>
      </section>

      <CTASection
        eyebrow="Still Have Questions?"
        headline="Let's talk through your goals."
        buttonText="Contact Studio Support"
        subtext="Our team is happy to answer scope, technical architecture, or retainer questions directly."
      />
    </PageTransition>
  );
};
