import React, { useMemo, useState } from 'react';
import { Coffee, Globe2, Search, Sparkles } from 'lucide-react';
import { teamMembers } from '@/data/team';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { TeamCard } from '@/components/TeamCard';
import { Button } from '@/components/Button';
import { CTASection } from '@/components/CTASection';

const culturePerks = [
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: 'Meeting-Free Mornings',
    desc: 'Every day until 12:30 stays dedicated to deep design, strategy, and coding flow.',
  },
  {
    icon: <Globe2 className="w-5 h-5" />,
    title: 'Global Studio Exchanges',
    desc: 'Annual cross-hub residencies rotating between New York, London, and Berlin.',
  },
  {
    icon: <Coffee className="w-5 h-5" />,
    title: 'Friday Craft Pin-Ups',
    desc: 'Open studio critiques celebrating bold experiments, typography studies, and motion tests.',
  },
];

export const TeamPage: React.FC = () => {
  useDocumentTitle(
    'Our Team',
    'Meet the 8 senior creative directors, strategists, UI/UX designers, motion artists, and frontend architects at AgencyX.'
  );
  const [activeDepartment, setActiveDepartment] = useState('All');
  const [search, setSearch] = useState('');
  const departments = ['All', ...new Set(teamMembers.map((member) => member.department))];
  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return teamMembers.filter((member) => {
      const matchesDepartment = activeDepartment === 'All' || member.department === activeDepartment;
      const matchesQuery =
        !query ||
        member.name.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query) ||
        member.skills.some((skill) => skill.toLowerCase().includes(query));
      return matchesDepartment && matchesQuery;
    });
  }, [activeDepartment, search]);

  return (
    <PageTransition>
      {/* Team Hero */}
      <PageHero
        eyebrow="Our Creative Collective" title="Independent thinkers obsessed with" highlight="craft." description="No bloated hierarchy. At AgencyX, every client works directly alongside our eight senior directors, designers, strategists, and principal engineers." ghostWord="TEAM"
      />

      {/* Team Introduction & 8 Member Cards */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <SectionHeading
            eyebrow="8 Senior Specialists"
            title="Meet the multidisciplinary"
            highlight="team."
            subtitle="Click any team member to inspect their creative philosophy, core expertise, and selected case studies."
          />

          <div className="space-y-8">
            <div className="flex flex-col gap-5 border-b border-theme pb-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter team by discipline">
                {departments.map((department) => {
                  const selected = activeDepartment === department;
                  return (
                    <button
                      key={department}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveDepartment(department)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                        selected
                          ? 'bg-[#8A4EF7] text-white'
                          : 'border border-theme-strong bg-theme-surface text-theme-secondary hover:border-[#9B5CFF] hover:text-theme-primary'
                      }`}
                    >
                      {department}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-theme-muted" />
                <label htmlFor="team-search" className="sr-only">Search team members</label>
                <input
                  id="team-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Name, role, or skill..."
                  className="w-full rounded-full border border-theme-strong bg-theme-surface py-2.5 pl-11 pr-4 text-sm text-theme-primary placeholder:text-theme-muted focus:border-[#9B5CFF] focus:outline-none"
                />
              </div>
            </div>

            <p className="text-xs font-medium uppercase tracking-widest text-theme-muted">
              {filteredMembers.length} of {teamMembers.length} creative experts
            </p>

            {filteredMembers.length ? (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
                {filteredMembers.map((member, index) => (
                  <TeamCard key={member.id} member={member} index={index} />
                ))}
              </div>
            ) : (
              <div className="border-y border-theme py-12 text-center">
                <p className="font-display text-xl font-semibold text-theme-primary">No team members match your search.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setActiveDepartment('All');
                  }}
                  className="mt-3 text-sm font-medium text-accent-purple underline underline-offset-4"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Agency Culture Section */}
      <section className="py-20 sm:py-28 border-b border-theme bg-theme-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Studio Culture"
                title="Calm focus fuels bold"
                highlight="ideas."
              />
              <p className="text-base sm:text-lg text-theme-secondary leading-relaxed">
                Great creative work never emerges from burnout culture. We protect quiet research time, share work-in-progress early, and treat engineering and aesthetics as equal partners.
              </p>
              <div className="space-y-4 pt-2">
                {culturePerks.map((perk) => (
                  <div
                    key={perk.title}
                    className="flex items-start gap-4 rounded-2xl border border-theme bg-theme-surface p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9B5CFF]/15 text-accent-purple">
                      {perk.icon}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-theme-primary">{perk.title}</h3>
                      <p className="text-sm text-theme-secondary mt-1">{perk.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-theme-strong aspect-[4/3]">
                <img
                  src="https://images.pexels.com/photos/7495291/pexels-photo-7495291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="AgencyX team members collaborating during studio workshop"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="py-20 border-b border-theme">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-theme-strong bg-theme-surface p-8 sm:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-orange">
                Careers at AgencyX
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-theme-primary">
                Think you belong in the studio?
              </h2>
              <p className="text-base text-theme-secondary">
                We always welcome portfolios from curious brand designers, motion directors, and creative frontend engineers.
              </p>
            </div>
            <Button to="/contact" size="lg" showArrow className="shrink-0 self-start md:self-auto">
              Send Your Portfolio
            </Button>
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
};
