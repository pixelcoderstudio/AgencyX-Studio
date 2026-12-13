import React from 'react';
import { Award, Compass, Eye, Heart, ShieldCheck, Zap } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { teamMembers } from '@/data/team';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { TeamCard } from '@/components/TeamCard';
import { Button } from '@/components/Button';
import { CTASection } from '@/components/CTASection';

const values = [
  {
    icon: <Compass className="w-5 h-5" />,
    title: 'Strategic Conviction',
    description:
      'Every aesthetic decision answers a real market tension. We never decorate without strategic intent.',
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Kinetic Precision',
    description:
      'From micro-typography spacing to 60fps browser motion, craft lives in details most studios overlook.',
  },
  {
    icon: <Heart className="w-5 h-5" />,
    title: 'Human Clarity',
    description:
      'Interfaces should respect human cognitive bandwidth—calm, accessible, and unmistakably legible.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Transparent Partnership',
    description:
      'Zero agency theater. Clients work directly with senior directors and engineers in open weekly sprints.',
  },
];

const workingProcess = [
  { step: '01', name: 'Discover', detail: 'Immersive audits, user research, and opportunity synthesis.' },
  { step: '02', name: 'Strategize', detail: 'Positioning pillars, UX architecture, and visual direction.' },
  { step: '03', name: 'Create', detail: 'Identity craft, design systems, motion, and React builds.' },
  { step: '04', name: 'Launch', detail: 'Performance tuning, accessibility QA, and market rollout.' },
];

export const AboutPage: React.FC = () => {
  useDocumentTitle(
    'About Studio',
    'Learn the story, mission, philosophy, leadership team, and awards behind AgencyX Creative Studio.'
  );

  return (
    <PageTransition>
      {/* Hero */}
      <PageHero
        eyebrow="About AgencyX Studio" title="We build brands and digital flagships people" highlight="remember." description="Founded in 2017 between New York and London, AgencyX is an independent creative studio uniting brand strategy, editorial UI/UX design, and production web engineering." ghostWord="ABOUT"
      >
        {/* Editorial Studio Banner */}
          <div className="overflow-hidden rounded-[2rem] border border-theme-strong aspect-[16/8] sm:aspect-[21/9]">
            <img
              src="https://images.pexels.com/photos/6476257/pexels-photo-6476257.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="AgencyX strategists and designers collaborating in modern studio"
              className="h-full w-full object-cover"
            />
          </div>
      </PageHero>

      {/* Agency Introduction & Our Story */}
      <section className="py-20 sm:py-28 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <SectionHeading
              eyebrow="Our Story"
              title="Born to bridge editorial taste &amp; engineering"
              highlight="rigor."
            />
          </div>
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-theme-secondary leading-relaxed">
            <p>
              AgencyX began when four design directors and principal engineers grew frustrated by the traditional agency divide: branding houses handed off static PDFs that broke in production, while dev shops shipped fast software devoid of soul.
            </p>
            <p>
              We built a unified studio where brand strategy, visual art direction, motion systems, and frontend architecture evolve together inside one collaborative room. Every pixel is designed with awareness of browser physics, accessibility, and commercial conversion.
            </p>
            <p>
              Over eight years, our studio has partnered with venture-backed pioneers, luxury consumer houses, and cultural institutions across 18 countries.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Company Philosophy */}
      <section className="py-20 sm:py-28 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-theme bg-theme-surface p-8 sm:p-10 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9B5CFF]/15 text-accent-purple">
                <Compass className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-theme-primary">
                Our Mission
              </h2>
              <p className="text-base text-theme-secondary leading-relaxed">
                To empower ambitious founders and cultural leaders with unmistakable visual identities and high-craft digital products that compound trust, clarity, and commercial momentum.
              </p>
            </div>

            <div className="rounded-3xl border border-theme bg-theme-surface p-8 sm:p-10 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF7043]/15 text-accent-orange">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-theme-primary">
                Our Vision
              </h2>
              <p className="text-base text-theme-secondary leading-relaxed">
                A digital landscape where fewer, better-crafted experiences replace algorithmic noise—proving that thoughtful aesthetics and measurable performance belong together.
              </p>
            </div>
          </div>

          {/* Philosophy Manifesto */}
          <div className="rounded-[2rem] border border-theme-strong bg-theme-surface p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-purple">
                Company Philosophy
              </span>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-theme-primary">
                Fewer clients. Deeper craft.
              </h3>
            </div>
            <div className="lg:col-span-8 text-base sm:text-lg text-theme-secondary leading-relaxed">
              We deliberately cap active studio engagements each quarter so every partner receives senior creative attention—never junior hand-me-downs. By combining calm editorial focus with rapid engineering prototypes, we turn abstract ambition into enduring digital assets.
            </div>
          </div>
        </div>
      </section>

      {/* Creative Values */}
      <section className="py-20 sm:py-28 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Creative Values"
            title="Four principles guiding every"
            highlight="deliverable."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <div
                key={val.title}
                className="rounded-3xl border border-theme bg-theme-surface p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-theme-elevated text-accent-purple">
                    {val.icon}
                  </span>
                  <span className="font-display text-xs font-bold text-theme-muted">0{i + 1}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-theme-primary">{val.title}</h3>
                <p className="text-sm text-theme-secondary leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics & Working Process */}
      <section className="py-20 sm:py-28 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-theme bg-theme-surface p-7 space-y-2">
                <div className="font-display text-4xl sm:text-5xl font-bold text-theme-primary">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="font-display font-semibold text-theme-primary">{stat.label}</p>
                <p className="text-[11px] uppercase tracking-wider text-theme-muted">{stat.note}</p>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <SectionHeading
              eyebrow="Working Process"
              title="How our pods ship"
              highlight="excellence."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {workingProcess.map((item) => (
                <div key={item.step} className="rounded-3xl border border-theme bg-theme-surface p-7 space-y-3">
                  <span className="font-display text-xs font-bold uppercase tracking-widest text-accent-orange">
                    Phase {item.step}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-theme-primary">{item.name}</h3>
                  <p className="text-sm text-theme-secondary leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="py-20 sm:py-28 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Team Showcase"
              title="The creators shaping"
              highlight="AgencyX."
            />
            <Button to="/team" variant="outline" showArrow>
              Full Team Directory
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.slice(0, 4).map((m, idx) => (
              <TeamCard key={m.id} member={m} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition (Editable Demo Content) */}
      <section className="py-20 sm:py-28 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Recognition"
            title="Awards &amp; industry"
            highlight="honors."
            subtitle="Editable demo recognition items ready for your agency's verified accolades inside src/config/siteConfig.ts."
          />

          <div className="divide-y divide-[var(--border-subtle)] rounded-3xl border border-theme bg-theme-surface overflow-hidden">
            {siteConfig.awards.map((award) => (
              <div
                key={award.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-7 py-6 transition-colors hover:bg-theme-soft"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9B5CFF]/15 text-accent-purple">
                    <Award className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-theme-primary">{award.title}</h3>
                    <p className="text-sm text-theme-secondary">{award.body}</p>
                  </div>
                </div>
                <span className="font-display text-sm font-semibold text-theme-muted">{award.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
};
