import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Asterisk, Sparkles } from 'lucide-react';
import heroRibbonImg from '@/assets/hero-ribbon.jpg';
import studioSculptureImg from '@/assets/studio-sculpture.jpg';
import { siteConfig } from '@/config/siteConfig';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { teamMembers } from '@/data/team';
import { testimonials } from '@/data/testimonials';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { Button } from '@/components/Button';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectCard } from '@/components/ProjectCard';
import { ServiceCard } from '@/components/ServiceCard';
import { TeamCard } from '@/components/TeamCard';
import { TestimonialCard } from '@/components/TestimonialCard';
import { TestimonialSlider } from '@/components/TestimonialSlider';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { CTASection } from '@/components/CTASection';
import { RevealText } from '@/components/RevealText';
import { Marquee } from '@/components/Marquee';
import { ScrollHighlightText } from '@/components/ScrollHighlightText';

const processSteps = [
  {
    number: '01',
    title: 'Discover',
    duration: 'Week 01–02',
    summary:
      'Deep cultural immersion, stakeholder interviews, UX telemetry audits, and white-space competitive research.',
    deliverables: ['Brand & UX Audit', 'Audience Insights', 'Opportunity Brief'],
  },
  {
    number: '02',
    title: 'Strategize',
    duration: 'Week 03–04',
    summary:
      'Defining unmistakable category positioning, verbal narrative pillars, information architecture, and technical scope.',
    deliverables: ['Positioning Matrix', 'Site Architecture', 'Creative Direction Deck'],
  },
  {
    number: '03',
    title: 'Create',
    duration: 'Week 05–09',
    summary:
      'Crafting bespoke typography systems, editorial UI components, motion studies, and modular React codebases.',
    deliverables: ['Visual Identity & UI', 'Motion Choreography', 'Frontend Engineering'],
  },
  {
    number: '04',
    title: 'Launch',
    duration: 'Week 10+',
    summary:
      'Cross-device QA, Lighthouse speed calibration, seamless production deployment, and post-launch optimization.',
    deliverables: ['Core Web Vitals QA', 'Production Launch', 'Growth Playbook'],
  },
];

const marqueeDisciplines = [
  'Brand Strategy',
  'UI/UX Design',
  'Web Development',
  'Digital Marketing',
  'Creative Direction',
  'Motion Design',
];

const clientWordmarks = [
  'SOLIS',
  'Kinetix',
  'MONOLITH',
  'Nebula',
  'MAISON NOIR',
  'Velo',
  'AETHER',
  'Forma',
  'PULSE',
  'Horizon',
  'LUMINA',
];

export const HomePage: React.FC = () => {
  useDocumentTitle(
    'Creative Ideas. Digital Excellence.',
    'AgencyX is an award-caliber creative studio helping ambitious brands grow through strategy, branding, UI/UX design, and digital innovation.'
  );

  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  // Parallax for the hero centerpiece
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start end', 'end start'],
  });
  const ribbonY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0%', '0%'] : ['-7%', '7%']);
  const sideY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [30, -30]);

  const selectedProjects = projects.slice(0, 6);
  const previewTeam = teamMembers.slice(0, 4);

  return (
    <PageTransition>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-editorial-grid pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[18%] h-[30rem] w-[30rem] rounded-full bg-[#9B5CFF]/20 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 left-[10%] h-[24rem] w-[24rem] rounded-full bg-[#FF7043]/14 blur-[130px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial meta bar */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-theme pb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-theme-secondary sm:text-xs"
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-accent-purple" />
              {siteConfig.tagline}
            </span>
            <span className="inline-flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Now booking Q3 projects
            </span>
            <span className="hidden sm:inline">New York • London • Worldwide</span>
          </motion.div>

          {/* Oversized headline */}
          <h1 className="mt-10 font-display text-[clamp(2.5rem,7.2vw,7.75rem)] font-bold leading-[0.95] tracking-tight text-theme-primary sm:mt-14">
            <span className="block">
              <RevealText text="We Turn Creative" />
            </span>
            <span className="block">
              <RevealText text="Ideas Into" delay={0.18} />{' '}
              <motion.span
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
                className="inline-block h-[0.7em] w-[1.85em] translate-y-[0.02em] overflow-hidden rounded-full border border-theme-strong align-middle"
              >
                <img
                  src="https://images.pexels.com/photos/6835952/pexels-photo-6835952.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=700"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </motion.span>
            </span>
            <span className="block">
              <RevealText text="Digital Experiences." className="text-gradient-agency" delay={0.36} />
            </span>
          </h1>

          {/* Supporting copy + CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
          >
            <p className="max-w-md text-base leading-relaxed text-theme-secondary sm:text-lg lg:col-span-5">
              We help ambitious brands grow through strategy, branding, creative design and digital innovation.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-7 lg:justify-end">
              <Button to="/work" size="lg" showArrow>
                Explore Our Work
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Start a Project
              </Button>
            </div>
          </motion.div>

          {/* Full-width visual composition */}
          <div ref={visualRef} className="relative mt-14 grid grid-cols-1 gap-5 sm:mt-16 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-theme-strong bg-[#090909] sm:aspect-[16/9] lg:col-span-8">
              <motion.img
                src={heroRibbonImg}
                alt="AgencyX sculptural iridescent 3D light ribbon centerpiece"
                style={{ y: ribbonY }}
                className="absolute inset-0 h-full w-full scale-[1.14] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />

              {/* Rotating badge */}
              <a
                href="#selected-work"
                aria-label="Scroll to selected work"
                data-cursor="hover"
                className="absolute right-4 top-4 flex h-24 w-24 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md sm:right-8 sm:top-8 sm:h-32 sm:w-32"
              >
                <svg viewBox="0 0 120 120" className="animate-spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
                  <defs>
                    <path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="9.5"
                    fontWeight="600"
                    className="font-display uppercase"
                  >
                    <textPath href="#badge-circle" textLength="270" lengthAdjust="spacing">
                      Scroll to explore • Selected work •
                    </textPath>
                  </text>
                </svg>
                <ArrowDown className="relative h-5 w-5 sm:h-6 sm:w-6" />
              </a>

              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7043]">
                    Featured Showreel 2025
                  </span>
                  <p className="mt-1 font-display text-xl font-bold text-white sm:text-3xl">
                    Strategy, Identity &amp; Kinetic Web Flagships
                  </p>
                </div>
                <Link
                  to="/work"
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#090909]"
                >
                  <span>12 Case Studies</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Asymmetric collage stack */}
            <motion.div style={{ y: sideY }} className="grid grid-cols-2 gap-5 lg:col-span-4 lg:grid-cols-1">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-theme-strong bg-theme-surface lg:aspect-[16/10]">
                <img
                  src="https://images.pexels.com/photos/6835952/pexels-photo-6835952.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Editorial neon studio fashion direction"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                    Art Direction
                  </span>
                  <p className="font-display text-sm font-bold text-white sm:text-base">Maison Noir Capsule</p>
                </div>
              </div>

              <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-theme-strong bg-theme-surface lg:aspect-[16/10]">
                <img
                  src={studioSculptureImg}
                  alt="Brutalist gallery architecture with violet light beam"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9A6FF]">
                    Digital Architecture
                  </span>
                  <p className="font-display text-sm font-bold text-white sm:text-base">Brand Systems That Scale</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Disciplines marquee */}
      <section aria-label="Studio disciplines" className="overflow-hidden border-y border-theme bg-theme-soft py-6 sm:py-9">
        <Marquee
          duration={48}
          items={marqueeDisciplines.map((word, i) => (
            <span
              key={word}
              className={`inline-flex items-center gap-6 px-4 font-display text-[clamp(2.4rem,6.5vw,5.75rem)] font-bold uppercase leading-none tracking-tight sm:gap-10 sm:px-6 ${
                i % 2 === 0 ? 'text-theme-primary' : 'text-outline'
              }`}
            >
              {word}
              <Asterisk className="h-[0.6em] w-[0.6em] text-[#9B5CFF]" strokeWidth={2.5} />
            </span>
          ))}
        />
      </section>

      {/* 2. SELECTED PROJECTS */}
      <section id="selected-work" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected Projects"
              title="Crafted for brands that refuse to"
              highlight="blend in."
              subtitle="Six flagship transformations across brand identity, industrial hardware, SaaS product UI, and cultural campaigns."
            />
            <Button to="/work" variant="outline" showArrow className="shrink-0 self-start md:self-auto">
              View All 12 Projects
            </Button>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ProjectCard project={selectedProjects[0]} index={0} aspectClass="aspect-[16/10]" />
              </div>
              <div className="lg:col-span-5">
                <ProjectCard project={selectedProjects[1]} index={1} aspectClass="aspect-[16/10] lg:aspect-[4/3]" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ProjectCard project={selectedProjects[2]} index={2} aspectClass="aspect-[16/10] lg:aspect-[4/3]" />
              </div>
              <div className="lg:col-span-7">
                <ProjectCard project={selectedProjects[3]} index={3} aspectClass="aspect-[16/10]" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <ProjectCard project={selectedProjects[4]} index={4} aspectClass="aspect-[16/10]" />
              <ProjectCard project={selectedProjects[5]} index={5} aspectClass="aspect-[16/10]" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="border-t border-theme bg-theme-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What We Do"
              title="Multidisciplinary capabilities built for"
              highlight="momentum."
              subtitle="From strategic positioning to production React architecture, every discipline operates in tight creative unison."
            />
            <Button to="/services" variant="outline" showArrow className="shrink-0 self-start md:self-auto">
              All Services
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. AGENCY INTRODUCTION + 5. STATISTICS */}
      <section className="border-t border-theme py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="mb-8 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-theme-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9B5CFF]" />
            About AgencyX
          </span>

          <ScrollHighlightText
            text="We are an independent creative studio. We fuse strategy, design and code to build brands people remember and digital products people love."
            highlightWords={['strategy', 'design', 'code', 'remember', 'love']}
            className="font-display text-[clamp(1.85rem,4.4vw,4.25rem)] font-bold leading-[1.12] tracking-tight text-theme-primary"
          />

          <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-base leading-relaxed text-theme-secondary sm:text-lg">
                Founded in 2017, AgencyX brings together brand strategists, visual directors, motion artists, and principal frontend engineers. We believe great digital work should feel tactile, effortless, and commercially decisive.
              </p>
              <p className="text-base leading-relaxed text-theme-secondary">
                Instead of bloated account layers, clients collaborate directly with the senior creators building their work—producing faster decisions and noticeably sharper output.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button to="/about" showArrow>
                  Read Our Story
                </Button>
                <Button to="/team" variant="outline">
                  Meet the Experts
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-theme-strong">
                <img
                  src="https://images.pexels.com/photos/39190569/pexels-photo-39190569.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="AgencyX creative team collaborating around studio table"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <span className="text-xs font-medium uppercase tracking-widest">SoHo Studio Pin-Up Session</span>
                  <span className="rounded-full bg-[#8A4EF7] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
                    Est. 2017
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-16 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <div
                key={stat.label}
                className="space-y-2 rounded-3xl border border-theme bg-theme-surface p-6 sm:p-8"
              >
                <div className="font-display text-4xl font-bold text-theme-primary sm:text-6xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="font-display text-sm font-semibold text-theme-primary sm:text-base">{stat.label}</p>
                <p className="text-[11px] uppercase tracking-wider text-theme-muted">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Client wordmarks */}
        <div className="mt-16 border-y border-theme py-7">
          <p className="mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-theme-muted">
            Trusted by ambitious teams (demo client names)
          </p>
          <Marquee
            duration={38}
            reverse
            items={clientWordmarks.map((name) => (
              <span
                key={name}
                className="px-8 font-display text-2xl font-bold tracking-tight text-theme-muted transition-colors hover:text-theme-primary sm:px-12 sm:text-3xl"
              >
                {name}
              </span>
            ))}
          />
        </div>
      </section>

      {/* 6. CREATIVE PROCESS */}
      <section className="border-b border-theme bg-theme-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="Creative Process"
              title="Four deliberate stages from insight to"
              highlight="launch."
              subtitle="Select any phase to inspect how our senior team moves ambitious ideas from blank canvas to live flagship."
            />
          </div>

          {/* Timeline selector with progress line */}
          <div className="relative mb-8">
            <div aria-hidden="true" className="absolute left-0 right-0 top-0 hidden h-px bg-[var(--border-subtle)] lg:block" />
            <motion.div
              aria-hidden="true"
              className="absolute left-0 top-0 hidden h-px bg-gradient-to-r from-[#9B5CFF] to-[#FF7043] lg:block"
              animate={{ width: `${((activeStep + 1) / processSteps.length) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="grid grid-cols-2 gap-3 pt-0 sm:gap-4 lg:grid-cols-4 lg:pt-6">
              {processSteps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-pressed={isActive}
                    data-cursor="hover"
                    className={`group relative cursor-pointer rounded-2xl border p-5 text-left transition-all ${
                      isActive
                        ? 'border-[#9B5CFF] bg-theme-surface shadow-[0_0_30px_rgba(155,92,255,0.14)]'
                        : 'border-theme bg-theme-surface hover:border-theme-strong'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className={`font-display text-xs font-bold uppercase tracking-widest ${
                          isActive ? 'text-accent-purple' : 'text-theme-muted'
                        }`}
                      >
                        Step {step.number}
                      </span>
                      <span className="text-[11px] text-theme-muted">{step.duration}</span>
                    </div>
                    <p className="font-display text-xl font-bold text-theme-primary sm:text-2xl">{step.title}</p>
                    {isActive && (
                      <motion.div
                        layoutId="process-active-bar"
                        className="mt-4 h-1 w-full rounded-full bg-gradient-to-r from-[#9B5CFF] to-[#FF7043]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active step detail */}
          <motion.div
            key={processSteps[activeStep].number}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-theme-strong bg-theme-surface p-7 sm:p-10 lg:grid-cols-12"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[9rem] font-bold leading-none text-outline-soft sm:text-[13rem]"
            >
              {processSteps[activeStep].number}
            </span>
            <div className="relative space-y-3 lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-orange">
                Phase {processSteps[activeStep].number} — {processSteps[activeStep].duration}
              </span>
              <h3 className="font-display text-2xl font-bold text-theme-primary sm:text-4xl">
                {processSteps[activeStep].title}
              </h3>
              <p className="text-base leading-relaxed text-theme-secondary sm:text-lg">
                {processSteps[activeStep].summary}
              </p>
            </div>
            <div className="relative space-y-3 lg:col-span-5 lg:border-l lg:border-theme lg:pl-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-theme-muted">
                Key Phase Deliverables
              </p>
              <ul className="space-y-2.5">
                {processSteps[activeStep].deliverables.map((del) => (
                  <li key={del} className="flex items-center gap-3 text-sm font-medium text-theme-primary">
                    <span className="h-2 w-2 rounded-full bg-[#9B5CFF]" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Voices"
            title="Trusted by ambitious"
            highlight="leaders."
            subtitle="Illustrative demo testimonials reflecting the outcomes and creative rigor our partners experience."
          />

          <TestimonialSlider />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. TEAM PREVIEW */}
      <section className="border-t border-theme bg-theme-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="The Studio"
              title="Senior minds behind the"
              highlight="craft."
              subtitle="Meet four of the directors and architects leading strategy, design systems, and engineering at AgencyX."
            />
            <Button to="/team" variant="outline" showArrow className="shrink-0 self-start md:self-auto">
              Meet Full Team (8)
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {previewTeam.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <CTASection headline="Have a project in mind?" buttonText="Let's Create Something Great." />
    </PageTransition>
  );
};
