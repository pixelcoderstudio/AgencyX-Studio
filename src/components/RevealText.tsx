import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RevealTextProps {
  text: string;
  /** Applied to every word (use for gradients / weights). */
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Editorial masked text reveal: each word slides up from behind a clipping mask.
 * Renders inline so it can be composed inside any heading.
 */
export const RevealText: React.FC<RevealTextProps> = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.055,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');

  return (
    <>
      {words.map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden align-bottom -my-[0.1em]">
            <motion.span
              className={`inline-block leading-[1.2] will-change-transform ${className}`}
              initial={shouldReduceMotion ? false : { y: '112%' }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.85,
                delay: delay + i * stagger,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </>
  );
};
