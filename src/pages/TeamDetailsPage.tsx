import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase } from 'lucide-react';
import { FaLinkedinIn, FaDribbble, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { teamMembers } from '@/data/team';
import { projects } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectCard } from '@/components/ProjectCard';
import { TeamCard } from '@/components/TeamCard';
import { CTASection } from '@/components/CTASection';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const TeamDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const member = teamMembers.find((m) => m.slug === slug);

  useDocumentTitle(
    member ? `${member.name} — ${member.role}` : 'Page Not Found',
    member?.bio,
    member?.portrait
  );

  if (!member) return <NotFoundPage />;

  const selectedProjects = projects.filter((p) =>
    member.selectedProjectSlugs.includes(p.slug)
  );
  const relatedTeam = teamMembers.filter((m) => m.slug !== member.slug).slice(0, 4);

  return (
    <PageTransition>
      {/* Profile Hero */}
      <section className="pt-12 pb-20 sm:pt-16 sm:pb-24 bg-editorial-grid border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Link
            to="/team"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-theme-secondary hover:text-accent-purple transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Our Team</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-theme-strong aspect-[3/4] bg-theme-surface">
                <img
                  src={member.portrait}
                  alt={member.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#9B5CFF]/40 bg-[#9B5CFF]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-accent-purple">
                  {member.department}
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-theme-primary">
                  {member.name}
                </h1>
                <p className="font-display text-xl sm:text-2xl text-theme-secondary">
                  {member.role}
                </p>
              </div>

              <div className="flex flex-wrap gap-6 text-sm text-theme-secondary border-y border-theme py-4">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent-purple" />
                  {member.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-accent-orange" />
                  {member.experience} Experience
                </span>
              </div>

              <p className="text-base sm:text-lg text-theme-secondary leading-relaxed">
                {member.bio}
              </p>

              <blockquote className="rounded-2xl border border-theme bg-theme-surface p-6 font-display text-lg font-medium text-theme-primary">
                &ldquo;{member.philosophy}&rdquo;
              </blockquote>

              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {member.socials.linkedin && (
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-theme-strong bg-theme-surface px-4 py-2 text-xs font-semibold text-theme-primary hover:border-[#9B5CFF] hover:text-accent-purple transition-colors"
                  >
                    <FaLinkedinIn className="w-3.5 h-3.5" /> LinkedIn
                  </a>
                )}
                {member.socials.dribbble && (
                  <a
                    href={member.socials.dribbble}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-theme-strong bg-theme-surface px-4 py-2 text-xs font-semibold text-theme-primary hover:border-[#9B5CFF] hover:text-accent-purple transition-colors"
                  >
                    <FaDribbble className="w-3.5 h-3.5" /> Dribbble
                  </a>
                )}
                {member.socials.instagram && (
                  <a
                    href={member.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-theme-strong bg-theme-surface px-4 py-2 text-xs font-semibold text-theme-primary hover:border-[#9B5CFF] hover:text-accent-purple transition-colors"
                  >
                    <FaInstagram className="w-3.5 h-3.5" /> Instagram
                  </a>
                )}
                {member.socials.x && (
                  <a
                    href={member.socials.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-theme-strong bg-theme-surface px-4 py-2 text-xs font-semibold text-theme-primary hover:border-[#9B5CFF] hover:text-accent-purple transition-colors"
                  >
                    <FaXTwitter className="w-3.5 h-3.5" /> X
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section className="py-16 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-theme bg-theme-surface p-8 space-y-5">
            <h2 className="font-display text-2xl font-bold text-theme-primary">Core Skills</h2>
            <div className="flex flex-wrap gap-2.5">
              {member.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-theme-strong bg-theme-primary px-4 py-2 text-sm font-medium text-theme-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-theme bg-theme-surface p-8 space-y-5">
            <h2 className="font-display text-2xl font-bold text-theme-primary">
              Domain Expertise
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {member.expertise.map((exp) => (
                <span
                  key={exp}
                  className="rounded-full border border-[#9B5CFF]/40 bg-[#9B5CFF]/10 px-4 py-2 text-sm font-medium text-accent-purple"
                >
                  {exp}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      {selectedProjects.length > 0 && (
        <section className="py-20 sm:py-24 border-b border-theme bg-theme-soft">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <SectionHeading
              eyebrow="Selected Credits"
              title={`Projects led by ${member.name.split(' ')[0]}`}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {selectedProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Team Members */}
      <section className="py-20 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading eyebrow="Colleagues" title="More studio" highlight="experts." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedTeam.map((m, idx) => (
              <TeamCard key={m.id} member={m} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
};
