import React, { useRef } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface ScrollHighlightTextProps {
  text: string;
  /** Words (case-insensitive, punctuation ignored) that get the brand gradient. */
  highlightWords?: string[];
  className?: string;
}

const Word: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlighted: boolean;
}> = ({ word, progress, range, highlighted }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block ${highlighted ? 'text-gradient-agency' : ''}`}
    >
      {word}
    </motion.span>
  );
};

/**
 * Large statement paragraph whose words light up as the reader scrolls.
 */
export const ScrollHighlightText: React.FC<ScrollHighlightTextProps> = ({
  text,
  highlightWords = [],
  className = '',
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'end 0.5'],
  });

  const words = text.split(' ');
  const normalized = highlightWords.map((w) => w.toLowerCase());

  if (shouldReduceMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={`flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1.6 / words.length);
        const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
        return (
          <Word
            key={`${word}-${i}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            highlighted={normalized.includes(clean)}
          />
        );
      })}
    </p>
  );
};
