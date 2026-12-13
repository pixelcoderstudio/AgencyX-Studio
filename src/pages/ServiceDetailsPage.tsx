import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Layers } from 'lucide-react';
import { services } from '@/data/services';
import { projects } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceIcon, ServiceCard } from '@/components/ServiceCard';
import { ProjectCard } from '@/components/ProjectCard';
import { Button } from '@/components/Button';
import { CTASection } from '@/components/CTASection';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const ServiceDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  useDocumentTitle(
    service ? service.title : 'Page Not Found',
    service?.shortDescription,
    service?.heroImage
  );

  if (!service) return <NotFoundPage />;

  const relatedProjects = projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );
  const relatedServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-editorial-grid border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-theme-secondary hover:text-accent-purple transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9B5CFF]/15 text-accent-purple">
                  <ServiceIcon icon={service.icon} className="w-5 h-5" />
                </span>
                <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-accent-purple">
                  Capability {service.number}
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.0] tracking-tight text-theme-primary">
                {service.title}
              </h1>
              <p className="text-lg sm:text-xl text-theme-secondary max-w-2xl leading-relaxed">
                {service.shortDescription}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Button to="/contact" size="lg" showArrow>
                Book {service.shortTitle}
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="overflow-hidden rounded-[2rem] border border-theme-strong aspect-[16/8] sm:aspect-[21/9]">
            <img
              src={service.heroImage}
              alt={`${service.title} visual showcase`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Overview & What We Offer */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading eyebrow="Overview" title="Strategic depth meets execution" />
            <p className="text-base sm:text-lg text-theme-secondary leading-relaxed">
              {service.overview}
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-theme-strong bg-theme-surface px-4 py-1.5 text-xs font-medium text-theme-primary"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-theme bg-theme-surface p-8 sm:p-10 space-y-6">
            <h2 className="font-display text-2xl font-bold text-theme-primary">What We Offer</h2>
            <ul className="space-y-4">
              {service.offerings.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-theme-primary">
                  <CheckCircle2 className="w-5 h-5 text-accent-purple shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 sm:py-24 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Our Process"
            title="How we deliver"
            highlight={service.shortTitle}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.process.map((step) => (
              <div
                key={step.phase}
                className="rounded-3xl border border-theme bg-theme-surface p-8 space-y-3"
              >
                <span className="font-display text-xs font-bold uppercase tracking-widest text-accent-orange">
                  {step.phase}
                </span>
                <h3 className="font-display text-2xl font-bold text-theme-primary">{step.title}</h3>
                <p className="text-sm sm:text-base text-theme-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Deliverables */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-theme bg-theme-surface p-8 sm:p-10 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-purple">
              Business Impact
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-theme-primary">
              Key Benefits
            </h2>
            <ul className="space-y-4">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm sm:text-base text-theme-secondary">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#9B5CFF] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-theme bg-theme-surface p-8 sm:p-10 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-orange">
              Tangible Assets
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-theme-primary">
              Core Deliverables
            </h2>
            <ul className="space-y-4">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-3 text-sm sm:text-base text-theme-primary font-medium">
                  <Layers className="w-4 h-4 text-accent-orange shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-20 sm:py-24 border-b border-theme bg-theme-soft">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <SectionHeading
              eyebrow="Proof in Practice"
              title="Related case"
              highlight="studies."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((proj, idx) => (
                <ProjectCard key={proj.id} project={proj} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Explore More"
            title="Complementary studio"
            highlight="services."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((s, idx) => (
              <ServiceCard key={s.id} service={s} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline={`Ready to elevate your ${service.shortTitle.toLowerCase()}?`}
        buttonText="Start Your Brief"
      />
    </PageTransition>
  );
};
