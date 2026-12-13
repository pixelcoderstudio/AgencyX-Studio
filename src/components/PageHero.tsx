import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RevealText } from './RevealText';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  /** Rendered in the brand gradient after the title. */
  highlight?: string;
  description?: string;
  /** Oversized outlined word in the background (editorial detail). */
  ghostWord?: string;
  align?: 'left' | 'center';
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  highlight,
  description,
  ghostWord,
  align = 'left',
  children,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const titleWordCount = title.split(' ').length;
  const centered = align === 'center';

  // Size the ghost word so long words never overflow the viewport.
  const ghostSize = ghostWord
    ? `min(19rem, ${Math.min(21, 58 / (ghostWord.length * 0.74))}vw)`
    : undefined;

  return (
    <section className="relative overflow-hidden border-b border-theme bg-editorial-grid pt-14 pb-16 sm:pt-20 sm:pb-24">
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-80 w-80 rounded-full bg-[#9B5CFF]/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[6%] h-64 w-64 rounded-full bg-[#FF7043]/10 blur-[110px]"
      />

      {ghostWord && (
        <span
          aria-hidden="true"
          style={{ fontSize: ghostSize }}
          className="pointer-events-none absolute right-[2vw] top-6 select-none whitespace-nowrap font-display font-bold leading-none tracking-tighter text-outline-soft"
        >
          {ghostWord}
        </span>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`space-y-6 ${centered ? 'mx-auto max-w-5xl text-center' : 'max-w-5xl'}`}>
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-accent-purple ${
              centered ? 'justify-center' : ''
            }`}
          >
            <span className="h-px w-8 bg-current" />
            {eyebrow}
          </motion.span>

          <h1 className="font-display text-[clamp(2.4rem,7vw,6.25rem)] font-bold leading-[0.98] tracking-tight text-theme-primary">
            <RevealText text={title} />
            {highlight && (
              <>
                {' '}
                <RevealText
                  text={highlight}
                  className="text-gradient-agency"
                  delay={titleWordCount * 0.055 + 0.05}
                />
              </>
            )}
          </h1>

          {description && (
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className={`text-lg sm:text-xl leading-relaxed text-theme-secondary ${
                centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
              }`}
            >
              {description}
            </motion.p>
          )}
        </div>

        {children && <div className="mt-12 sm:mt-14">{children}</div>}
      </div>
    </section>
  );
};
