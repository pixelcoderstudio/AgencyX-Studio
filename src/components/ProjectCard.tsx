import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '@/data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  aspectClass?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index = 0,
  aspectClass = 'aspect-[16/10]',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.08, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-theme bg-theme-surface transition-colors hover:border-[#9B5CFF]/50"
    >
      <Link
        to={`/work/${project.slug}`}
        className={`relative block overflow-hidden bg-theme-elevated ${aspectClass}`}
        data-cursor="view"
        aria-label={`View ${project.title} case study`}
      >
        <img
          src={project.thumbnail}
          alt={`${project.title} — ${project.industry} project showcase`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-black/60 backdrop-blur-md px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white border border-white/15">
            {project.category}
          </span>
          <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-white/90 border border-white/15">
            {project.year}
          </span>
        </div>

        <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#090909] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent-purple">
            {project.industry}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-theme-primary group-hover:text-accent-purple transition-colors">
            <Link to={`/work/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="text-sm text-theme-secondary leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>
        </div>

        <div className="pt-2 border-t border-theme flex items-center justify-between">
          <span className="text-xs text-theme-muted">{project.client}</span>
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-theme-primary hover:text-accent-purple transition-colors"
            data-cursor="hover"
          >
            <span>View Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
