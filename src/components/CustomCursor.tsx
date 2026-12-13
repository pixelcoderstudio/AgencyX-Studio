import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'hover' | 'view';

/**
 * Desktop-only custom cursor.
 *  - default: thin ring
 *  - hover:   enlarged tinted ring over links / buttons
 *  - view:    labelled disc over elements marked data-cursor="view" (project images)
 */
export const CustomCursor: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 480, damping: 34, mass: 0.35 });
  const cursorY = useSpring(-100, { stiffness: 480, damping: 34, mass: 0.35 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024;
    if (!isFinePointer) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      setIsVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const marked = target?.closest('[data-cursor]') as HTMLElement | null;
      if (marked?.dataset.cursor === 'view') {
        setMode('view');
      } else if (marked || target?.closest('a, button')) {
        setMode('hover');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [shouldReduceMotion, cursorX, cursorY]);

  if (!enabled) return null;

  const size = mode === 'view' ? 92 : mode === 'hover' ? 46 : 20;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block"
      style={{ x: cursorX, y: cursorY, opacity: isVisible ? 1 : 0 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border"
        animate={{
          width: size,
          height: size,
          backgroundColor:
            mode === 'view'
              ? 'rgba(138, 78, 247, 0.95)'
              : mode === 'hover'
              ? 'rgba(155, 92, 255, 0.18)'
              : 'rgba(155, 92, 255, 0)',
          borderColor: mode === 'view' ? 'rgba(255,255,255,0.0)' : 'rgba(155, 92, 255, 0.85)',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      >
        {mode === 'view' && (
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
            View
          </span>
        )}
      </motion.div>
    </motion.div>
  );
};
