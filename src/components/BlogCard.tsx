import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { BlogArticle } from '@/data/blog';
import { teamMembers } from '@/data/team';

interface BlogCardProps {
  article: BlogArticle;
  index?: number;
}

export const BlogCard: React.FC<BlogCardProps> = ({ article, index = 0 }) => {
  const shouldReduceMotion = useReducedMotion();
  const author = teamMembers.find((m) => m.slug === article.authorSlug) ?? teamMembers[0];

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.25) }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-theme bg-theme-surface transition-colors hover:border-[#9B5CFF]/50"
    >
      <Link
        to={`/journal/${article.slug}`}
        data-cursor="hover"
        className="relative aspect-[16/10] overflow-hidden bg-theme-elevated"
        aria-label={`Read article: ${article.title}`}
      >
        <img
          src={article.featuredImage}
          alt={article.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-black/65 backdrop-blur-md px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white border border-white/15">
          {article.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 space-y-5">
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-xs text-theme-muted">
            <span>{article.date}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug text-theme-primary group-hover:text-accent-purple transition-colors">
            <Link to={`/journal/${article.slug}`}>{article.title}</Link>
          </h3>

          <p className="text-sm text-theme-secondary leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-theme">
          <Link to={`/team/${author.slug}`} className="flex items-center gap-2.5 group/author">
            <img
              src={author.portrait}
              alt={author.name}
              className="h-8 w-8 rounded-full object-cover border border-theme-strong"
            />
            <span className="text-xs font-medium text-theme-primary group-hover/author:text-accent-purple transition-colors">
              {author.name}
            </span>
          </Link>

          <Link
            to={`/journal/${article.slug}`}
            data-cursor="hover"
            className="inline-flex items-center gap-1 font-display text-xs font-semibold uppercase tracking-wider text-theme-primary hover:text-accent-purple"
          >
            <span>Read</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
