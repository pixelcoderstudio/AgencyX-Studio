import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Compass,
  Layers,
  Code2,
  TrendingUp,
  Sparkles,
  Play,
  ArrowUpRight,
} from 'lucide-react';
import { ServiceItem, ServiceIconKey } from '@/data/services';
import { spotlightMove } from '@/utils/spotlight';

export const ServiceIcon: React.FC<{ icon: ServiceIconKey; className?: string }> = ({
  icon,
  className = 'w-6 h-6',
}) => {
  switch (icon) {
    case 'compass':
      return <Compass className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'trending':
      return <TrendingUp className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'play':
      return <Play className={className} />;
  }
};

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index = 0 }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.28) }}
      onMouseMove={spotlightMove}
      className="spotlight group relative flex flex-col justify-between rounded-3xl border border-theme bg-theme-surface p-7 sm:p-8 transition-all duration-300 hover:border-[#9B5CFF]/60 hover:-translate-y-1"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-theme-strong bg-theme-elevated text-accent-purple transition-colors group-hover:bg-[#9B5CFF] group-hover:text-white group-hover:border-[#9B5CFF]">
            <ServiceIcon icon={service.icon} className="w-6 h-6" />
          </div>
          <span className="font-display text-sm font-semibold tracking-widest text-theme-muted">
            {service.number}
          </span>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-2xl font-bold text-theme-primary group-hover:text-accent-purple transition-colors">
            <Link to={`/services/${service.slug}`}>{service.title}</Link>
          </h3>
          <p className="text-sm sm:text-base text-theme-secondary leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="mt-8 pt-5 border-t border-theme flex items-center justify-between">
        <Link
          to={`/services/${service.slug}`}
          data-cursor="hover"
          className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-theme-primary group-hover:text-accent-purple transition-colors"
        >
          <span>Explore Capability</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.article>
  );
};
