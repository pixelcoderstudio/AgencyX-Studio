import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projectCategories, projects, ProjectCategory, ProjectItem } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { PageHero } from '@/components/PageHero';
import { ProjectCard } from '@/components/ProjectCard';
import { Button } from '@/components/Button';
import { CTASection } from '@/components/CTASection';

const INITIAL_COUNT = 6;

type ViewMode = 'grid3' | 'grid2' | 'list';

const viewOptions: { id: ViewMode; label: string }[] = [
  { id: 'grid3', label: 'Grid 3' },
  { id: 'grid2', label: 'Grid 2' },
  { id: 'list', label: 'List' },
];

/** Editorial list view with a cursor-following image preview. */
const ProjectList: React.FC<{ items: ProjectItem[] }> = ({ items }) => {
  const [hovered, setHovered] = useState<ProjectItem | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const y = useSpring(mouseY, { stiffness: 260, damping: 28 });

  const snapToPointer = (e: React.MouseEvent) => {
    const nx = e.clientX + 36;
    const ny = e.clientY - 112;
    mouseX.set(nx);
    mouseY.set(ny);
    // Only snap when the preview is not on screen yet (avoids a fly-in from 0,0)
    if (!hovered) {
      x.jump(nx);
      y.jump(ny);
    }
  };

  return (
    <div
      onMouseMove={(e) => {
        mouseX.set(e.clientX + 36);
        mouseY.set(e.clientY - 112);
      }}
      onMouseLeave={() => setHovered(null)}
      className="border-t border-theme"
    >
      {items.map((project, i) => (
        <Link
          key={project.id}
          to={`/work/${project.slug}`}
          data-cursor="hover"
          onMouseEnter={(e) => {
            snapToPointer(e);
            setHovered(project);
          }}
          onFocus={() => setHovered(project)}
          onBlur={() => setHovered(null)}
          className="group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-b border-theme px-1 py-6 transition-colors hover:bg-theme-soft sm:px-3 sm:py-8"
        >
          <span className="col-span-2 font-display text-xs font-semibold tracking-widest text-theme-muted sm:col-span-1">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="col-span-10 font-display text-3xl font-bold tracking-tight text-theme-primary transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent-purple sm:col-span-6 sm:text-5xl lg:text-6xl">
            {project.title}
          </h3>
          <p className="col-span-10 col-start-3 text-xs text-theme-secondary sm:hidden">
            {project.category} · {project.year}
          </p>
          <p className="hidden text-sm text-theme-secondary sm:col-span-3 sm:block">
            <span className="block font-medium text-theme-primary">{project.category}</span>
            {project.industry}
          </p>
          <span className="hidden items-center justify-end gap-3 font-display text-sm text-theme-muted sm:col-span-2 sm:flex">
            {project.year}
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-purple" />
          </span>
        </Link>
      ))}

      <AnimatePresence>
        {hovered && (
          <motion.div
            key="list-preview"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.2 }}
            style={{ x, y }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden h-56 w-80 overflow-hidden rounded-2xl border border-theme-strong bg-theme-surface shadow-2xl lg:block"
          >
            <img src={hovered.thumbnail} alt="" className="h-full w-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const WorkPage: React.FC = () => {
  useDocumentTitle(
    'Portfolio & Case Studies',
    'Browse 12 selected AgencyX case studies across Branding, Web Design, Development, Digital Marketing, and Creative Direction.'
  );

  const [selectedCategory, setSelectedCategory] = useState<'All Projects' | ProjectCategory>('All Projects');
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [view, setView] = useState<ViewMode>('grid3');

  const featuredProject = projects[0];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  const handleCategoryChange = (cat: 'All Projects' | ProjectCategory) => {
    setSelectedCategory(cat);
    setVisibleCount(INITIAL_COUNT);
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow={`Selected Archive (${projects.length} Works)`}
        title="Digital craft & brand systems built to"
        highlight="lead markets."
        description="Explore our archive of brand transformations, custom React flagships, industrial launches, and cultural campaigns."
        ghostWord="WORK"
      >
        {/* Featured Spotlight Case Study */}
        <div className="group relative grid grid-cols-1 overflow-hidden rounded-[2rem] border border-theme-strong bg-theme-surface lg:grid-cols-12">
          <Link
            to={`/work/${featuredProject.slug}`}
            className="relative aspect-[16/10] overflow-hidden bg-theme-elevated lg:col-span-7 lg:aspect-auto"
            data-cursor="view"
            aria-label={`Read the ${featuredProject.title} case study`}
          >
            <img
              src={featuredProject.coverImage}
              alt={featuredProject.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute left-5 top-5 rounded-full bg-[#8A4EF7] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              Featured Case Study
            </span>
          </Link>

          <div className="flex flex-col justify-between space-y-6 p-8 sm:p-10 lg:col-span-5 lg:p-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-theme-muted">
                <span>{featuredProject.industry}</span>
                <span>•</span>
                <span>{featuredProject.year}</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-theme-primary sm:text-4xl">
                <Link to={`/work/${featuredProject.slug}`} className="transition-colors hover:text-accent-purple">
                  {featuredProject.title}
                </Link>
              </h2>
              <p className="text-base leading-relaxed text-theme-secondary">{featuredProject.overview}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {featuredProject.servicesDelivered.map((tag) => (
                  <span key={tag} className="rounded-full border border-theme px-3 py-1 text-xs text-theme-secondary">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-theme pt-4">
              <span className="text-xs text-theme-muted">{featuredProject.client}</span>
              <Button to={`/work/${featuredProject.slug}`} showArrow>
                Read Case Study
              </Button>
            </div>
          </div>
        </div>
      </PageHero>

      {/* Filter bar, view switcher & project archive */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 border-b border-theme pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Portfolio categories">
                {projectCategories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(cat)}
                      data-cursor="hover"
                      className={`cursor-pointer rounded-full px-5 py-2.5 font-display text-xs font-medium transition-all sm:text-sm ${
                        isActive
                          ? 'bg-[#8A4EF7] text-white shadow-[0_0_20px_rgba(155,92,255,0.3)]'
                          : 'border border-theme-strong bg-theme-surface text-theme-secondary hover:border-[#9B5CFF] hover:text-theme-primary'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* View switcher */}
              <div className="flex items-center gap-1 font-display text-xs font-semibold uppercase tracking-widest" role="group" aria-label="Change layout">
                {viewOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setView(opt.id)}
                    aria-pressed={view === opt.id}
                    data-cursor="hover"
                    className={`cursor-pointer rounded-full px-3 py-2 transition-colors ${
                      view === opt.id ? 'bg-theme-elevated text-theme-primary' : 'text-theme-muted hover:text-theme-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs font-medium uppercase tracking-widest text-theme-muted">
              Showing {displayedProjects.length} of {filteredProjects.length} projects
            </p>
          </div>

          {/* Archive */}
          {view === 'list' ? (
            <ProjectList items={displayedProjects} />
          ) : (
            <div
              className={`grid grid-cols-1 gap-7 ${
                view === 'grid3' ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {displayedProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  aspectClass={view === 'grid2' ? 'aspect-[4/3]' : 'aspect-[16/10]'}
                />
              ))}
            </div>
          )}

          {/* Load more */}
          {hasMore && (
            <div className="pt-4 text-center">
              <Button variant="outline" size="lg" onClick={() => setVisibleCount((prev) => prev + 6)} className="gap-2">
                <span>Load More Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
};
