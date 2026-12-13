import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from './Button';

interface CTASectionProps {
  eyebrow?: string;
  headline?: string;
  buttonText?: string;
  to?: string;
  subtext?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  eyebrow = 'Start a Conversation',
  headline = 'Have a project in mind?',
  buttonText = "Let's Create Something Great.",
  to = '/contact',
  subtext = 'Available for select Q2 & Q3 brand, product, and web flagship partnerships worldwide.',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] border border-theme-strong bg-theme-surface px-6 py-16 sm:px-14 sm:py-24 text-center"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#9B5CFF]/25 via-[#FF7043]/20 to-[#9B5CFF]/25 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-theme-strong bg-theme-primary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-theme-secondary">
              <span className="h-2 w-2 rounded-full bg-[#FF7043] animate-pulse" />
              <span>{eyebrow}</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.02] tracking-tight text-theme-primary">
              {headline}
            </h2>

            <p className="mx-auto max-w-xl text-base sm:text-lg text-theme-secondary leading-relaxed">
              {subtext}
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Button to={to} size="lg" showArrow>
                {buttonText}
              </Button>
              <Button to="/work" variant="outline" size="lg">
                View Case Studies
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
