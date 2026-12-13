import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FaLinkedinIn, FaDribbble, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { TeamMember } from '@/data/team';

interface TeamCardProps {
  member: TeamMember;
  index?: number;
}

export const TeamCard: React.FC<TeamCardProps> = ({ member, index = 0 }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.25) }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-theme bg-theme-surface transition-colors hover:border-[#9B5CFF]/50"
    >
      <Link
        to={`/team/${member.slug}`}
        data-cursor="hover"
        className="relative aspect-[3/4] overflow-hidden bg-theme-elevated"
        aria-label={`View profile for ${member.name}`}
      >
        <img
          src={member.portrait}
          alt={`${member.name} — ${member.role}`}
          loading="lazy"
          className="h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white border border-white/15">
            {member.department}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#090909] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
        <div>
          <h3 className="font-display text-xl font-bold text-theme-primary group-hover:text-accent-purple transition-colors">
            <Link to={`/team/${member.slug}`}>{member.name}</Link>
          </h3>
          <p className="mt-1 text-sm text-theme-secondary">{member.role}</p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-theme">
          <div className="flex items-center gap-2 text-theme-muted">
            {member.socials.linkedin && (
              <a
                href={member.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="p-1.5 rounded-full hover:text-accent-purple transition-colors"
              >
                <FaLinkedinIn className="w-3.5 h-3.5" />
              </a>
            )}
            {member.socials.dribbble && (
              <a
                href={member.socials.dribbble}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} Dribbble`}
                className="p-1.5 rounded-full hover:text-accent-purple transition-colors"
              >
                <FaDribbble className="w-3.5 h-3.5" />
              </a>
            )}
            {member.socials.instagram && (
              <a
                href={member.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} Instagram`}
                className="p-1.5 rounded-full hover:text-accent-purple transition-colors"
              >
                <FaInstagram className="w-3.5 h-3.5" />
              </a>
            )}
            {member.socials.x && (
              <a
                href={member.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} X`}
                className="p-1.5 rounded-full hover:text-accent-purple transition-colors"
              >
                <FaXTwitter className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <Link
            to={`/team/${member.slug}`}
            className="font-display text-xs font-semibold uppercase tracking-wider text-theme-primary hover:text-accent-purple"
          >
            Profile →
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
