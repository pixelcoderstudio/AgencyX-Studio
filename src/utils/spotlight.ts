import type { MouseEvent } from 'react';

/** Feeds the cursor position into CSS vars used by the `.spotlight` hover glow. */
export const spotlightMove = (e: MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};
