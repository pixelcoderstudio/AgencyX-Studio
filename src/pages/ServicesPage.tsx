import React from 'react';
import { Check } from 'lucide-react';
import { services, technologyStack } from '@/data/services';
import { faqs } from '@/data/faqs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard, ServiceIcon } from '@/components/ServiceCard';
import { FAQAccordion } from '@/components/FAQAccordion';
import { Button } from '@/components/Button';
import { CTASection } from '@/components/CTASection';

const processSteps = [
  { step: '01', title: 'Discover', desc: 'Stakeholder interviews, brand & UX audits, and market research.' },
  { step: '02', title: 'Strategize', desc: 'Category positioning, architecture blueprints, and art direction.' },
  { step: '03', title: 'Create', desc: 'Identity design, UI components, motion films, and React builds.' },
  { step: '04', title: 'Launch', desc: 'Accessibility QA, speed optimization, rollout, and optimization.' },
];

export const ServicesPage: React.FC = () => {
  useDocumentTitle(
    'Services & Capabilities',
    'Explore AgencyX capabilities across Brand Strategy, UI/UX Design, Website Development, Digital Marketing, Creative Direction, and Motion Design.'
  );

  const serviceFaqs = faqs.filter((f) => f.category === 'Services' || f.category === 'Process');

  return (
    <PageTransition>
      {/* Services Hero */}
      <PageHero
        eyebrow="Studio Capabilities" title="End-to-end creative craft engineered for" highlight="growth." description="We pair sharp strategic thinking with world-class visual craft and production engineering so every brand touchpoint performs as brilliantly as it looks." ghostWord="SERVICES"
      />

      {/* Services Intro & 6 Service Cards */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <SectionHeading
            eyebrow="Six Core Pillars"
            title="Integrated disciplines under one"
            highlight="roof."
            subtitle="Explore each practice area below or dive straight into detailed deliverables and timelines."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky jump navigation keeps the long service index easy to scan. */}
      <nav
        aria-label="Jump to a service"
        className="sticky top-[4.5rem] z-30 border-b border-theme bg-theme-glass backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          <span className="mr-2 shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-theme-muted">
            Jump to
          </span>
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="shrink-0 rounded-full border border-transparent px-3.5 py-1.5 text-xs font-medium text-theme-secondary transition-colors hover:border-theme-strong hover:bg-theme-surface hover:text-theme-primary"
            >
              {service.shortTitle}
            </a>
          ))}
        </div>
      </nav>

      {/* Six Individual Service Deep-Dive Sections */}
      <section className="py-20 sm:py-28 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {services.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.slug}
                className="scroll-mt-32 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-6 space-y-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9B5CFF]/15 text-accent-purple">
                      <ServiceIcon icon={service.icon} className="w-5 h-5" />
                    </span>
                    <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-theme-muted">
                      Discipline {service.number}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-theme-primary">
                    {service.title}
                  </h2>

                  <p className="text-base sm:text-lg text-theme-secondary leading-relaxed">
                    {service.overview}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {service.offerings.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-theme-primary"
                      >
                        <Check className="w-4 h-4 text-accent-purple shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Button to={`/services/${service.slug}`} showArrow>
                      View {service.shortTitle} Details
                    </Button>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="overflow-hidden rounded-[2rem] border border-theme-strong bg-theme-surface aspect-[16/11]">
                    <img
                      src={service.heroImage}
                      alt={`${service.title} creative showcase`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tools & Technologies */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Tools & Stack"
            title="Modern instruments for modern"
            highlight="craft."
            subtitle="We choose proven, maintainable technologies that unlock expressive creativity without slowing down your internal team."
          />

          <div className="flex flex-wrap gap-3">
            {technologyStack.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-theme-strong bg-theme-surface px-5 py-2.5 font-display text-sm font-medium text-theme-primary transition-colors hover:border-[#9B5CFF]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="py-20 sm:py-24 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Working Process"
            title="A calm, predictable cadence from brief to"
            highlight="release."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-theme bg-theme-surface p-7 space-y-3"
              >
                <span className="font-display text-xs font-bold uppercase tracking-widest text-accent-orange">
                  Step {item.step}
                </span>
                <h3 className="font-display text-2xl font-bold text-theme-primary">{item.title}</h3>
                <p className="text-sm text-theme-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services FAQs */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Common Questions"
            title="Answers on scope, timeline &"
            highlight="collaboration."
            align="center"
          />
          <FAQAccordion items={serviceFaqs} />
        </div>
      </section>

      <CTASection
        headline="Need a tailored studio scope?"
        buttonText="Request a Proposal"
      />
    </PageTransition>
  );
};
