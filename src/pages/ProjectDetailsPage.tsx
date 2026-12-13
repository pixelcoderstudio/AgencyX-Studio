import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Monitor, Smartphone, Quote } from 'lucide-react';
import { projects } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectGallery } from '@/components/ProjectGallery';
import { CTASection } from '@/components/CTASection';

export const ProjectDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = Math.max(
    0,
    projects.findIndex((p) => p.slug === slug)
  );
  const project = projects.find((p) => p.slug === slug);

  useDocumentTitle(
    project ? `${project.title} — Case Study` : 'Page Not Found',
    project?.shortDescription,
    project?.coverImage
  );

  if (!project) return <NotFoundPage />;

  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <PageTransition>
      {/* Case Study Hero */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-editorial-grid border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-theme-secondary hover:text-accent-purple transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-orange">
                {project.category} // Case Study
              </span>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.0] tracking-tight text-theme-primary">
                {project.title}
              </h1>
              <p className="text-lg sm:text-xl text-theme-secondary max-w-2xl leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 rounded-3xl border border-theme bg-theme-surface p-6 space-y-4 text-sm">
              <div className="flex justify-between border-b border-theme pb-2.5">
                <span className="text-theme-muted uppercase text-xs tracking-wider">Client</span>
                <span className="font-medium text-theme-primary text-right">{project.client}</span>
              </div>
              <div className="flex justify-between border-b border-theme pb-2.5">
                <span className="text-theme-muted uppercase text-xs tracking-wider">Industry</span>
                <span className="font-medium text-theme-primary text-right">{project.industry}</span>
              </div>
              <div className="flex justify-between border-b border-theme pb-2.5">
                <span className="text-theme-muted uppercase text-xs tracking-wider">Year</span>
                <span className="font-medium text-theme-primary">{project.year}</span>
              </div>
              <div>
                <span className="block text-theme-muted uppercase text-xs tracking-wider mb-2">
                  Services Delivered
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.servicesDelivered.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-theme-elevated px-3 py-1 text-xs font-medium text-theme-primary"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Cover Image */}
          <div className="overflow-hidden rounded-[2rem] border border-theme-strong aspect-[16/9] sm:aspect-[21/9]">
            <img
              src={project.coverImage}
              alt={`${project.title} flagship cover`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Overview, Challenge & Strategy */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-purple">
                01. Project Overview
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-theme-primary">
                Context &amp; Ambition
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg sm:text-xl text-theme-secondary leading-relaxed">
                {project.overview}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-theme">
            <div className="rounded-3xl border border-theme bg-theme-surface p-8 sm:p-10 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-orange">
                02. Client Challenge
              </span>
              <h3 className="font-display text-2xl font-bold text-theme-primary">
                The Strategic Tension
              </h3>
              <p className="text-base text-theme-secondary leading-relaxed">{project.challenge}</p>
            </div>

            <div className="rounded-3xl border border-theme bg-theme-surface p-8 sm:p-10 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-purple">
                03. Creative Strategy
              </span>
              <h3 className="font-display text-2xl font-bold text-theme-primary">
                Our Strategic Direction
              </h3>
              <p className="text-base text-theme-secondary leading-relaxed">{project.strategy}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Process */}
      <section className="py-20 sm:py-24 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="04. Design Process"
            title="From insight to pixel"
            highlight="craft."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.designProcess.map((item, idx) => (
              <div
                key={item.step}
                className="rounded-3xl border border-theme bg-theme-surface p-8 space-y-3"
              >
                <span className="font-display text-xs font-bold uppercase tracking-widest text-accent-purple">
                  Phase 0{idx + 1}
                </span>
                <h3 className="font-display text-xl font-bold text-theme-primary">{item.step}</h3>
                <p className="text-sm sm:text-base text-theme-secondary leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Gallery */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="05. Visual Gallery"
            title="Art direction &amp; system"
            highlight="plates."
          />
          <ProjectGallery images={project.gallery} />
        </div>
      </section>

      {/* Desktop & Mobile Mockups Presentation */}
      <section className="py-20 sm:py-24 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="06. Responsive Architecture"
            title="Desktop &amp; mobile"
            highlight="execution."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Desktop Mockup Frame */}
            <div className="lg:col-span-8 rounded-3xl border border-theme-strong bg-theme-surface p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="flex items-center justify-between border-b border-theme pb-4">
                <div className="flex items-center gap-2.5 text-sm font-display font-semibold text-theme-primary">
                  <Monitor className="w-4 h-4 text-accent-purple" />
                  <span>Desktop Viewport — 1440px</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden rounded-full border border-theme bg-theme-primary px-4 py-1 text-[11px] text-theme-muted sm:inline">
                    {project.slug}.agencyx.studio
                  </span>
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-theme bg-[#090909] aspect-[16/9]">
                <img
                  src={project.thumbnail}
                  alt={`${project.title} desktop mockup`}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="text-sm text-theme-secondary leading-relaxed">
                {project.mockupHighlights.desktopSummary}
              </p>
            </div>

            {/* Mobile Mockup Frame */}
            <div className="lg:col-span-4 rounded-3xl border border-theme-strong bg-theme-surface p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="flex items-center justify-between border-b border-theme pb-4">
                <div className="flex items-center gap-2.5 text-sm font-display font-semibold text-theme-primary">
                  <Smartphone className="w-4 h-4 text-accent-orange" />
                  <span>Mobile — 375px</span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[230px] overflow-hidden rounded-[2.25rem] border-[6px] border-[#1c1c1c] bg-[#090909] aspect-[9/16] shadow-2xl ring-1 ring-white/10">
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black"
                />
                <img
                  src={project.coverImage}
                  alt={`${project.title} mobile mockup`}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="text-sm text-theme-secondary leading-relaxed">
                {project.mockupHighlights.mobileSummary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Results & Client Testimonial */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <SectionHeading
            eyebrow="07. Outcomes"
            title="Illustrative demo"
            highlight="results."
            subtitle="Replaceable demo metrics showing how AgencyX presents commercial impact."
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-3xl border border-theme bg-theme-surface p-8 space-y-2"
              >
                <p className="font-display text-4xl sm:text-5xl font-bold text-gradient-agency">
                  {metric.value}
                </p>
                <p className="font-display text-lg font-bold text-theme-primary">{metric.label}</p>
                <p className="text-xs uppercase tracking-wider text-theme-muted">{metric.note}</p>
              </div>
            ))}
          </div>

          {/* Client Testimonial */}
          <div className="rounded-[2rem] border border-theme-strong bg-theme-surface p-8 sm:p-12 space-y-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#9B5CFF]/15 text-accent-purple">
              <Quote className="w-5 h-5" />
            </span>
            <blockquote className="font-display text-2xl sm:text-3xl font-medium leading-snug text-theme-primary max-w-4xl">
              &ldquo;{project.testimonial.quote}&rdquo;
            </blockquote>
            <div>
              <p className="font-display font-bold text-theme-primary">
                {project.testimonial.author}
              </p>
              <p className="text-sm text-theme-secondary">{project.testimonial.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Previous & Next Project */}
      <section className="py-16 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to={`/work/${prevProject.slug}`}
            data-cursor="hover"
            className="group rounded-3xl border border-theme bg-theme-surface p-7 flex items-center justify-between gap-4 hover:border-[#9B5CFF] transition-colors"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-theme-muted">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous Case Study
              </span>
              <p className="font-display text-xl sm:text-2xl font-bold text-theme-primary group-hover:text-accent-purple transition-colors">
                {prevProject.title}
              </p>
            </div>
          </Link>

          <Link
            to={`/work/${nextProject.slug}`}
            data-cursor="hover"
            className="group rounded-3xl border border-theme bg-theme-surface p-7 flex items-center justify-between gap-4 text-right hover:border-[#9B5CFF] transition-colors"
          >
            <div className="ml-auto space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-theme-muted">
                Next Case Study <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <p className="font-display text-xl sm:text-2xl font-bold text-theme-primary group-hover:text-accent-purple transition-colors">
                {nextProject.title}
              </p>
            </div>
          </Link>
        </div>
      </section>

      <CTASection
        headline="Want similar momentum for your brand?"
        buttonText="Start a Project"
      />
    </PageTransition>
  );
};
