import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';

export const TestimonialSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[activeIndex];

  return (
    <div className="rounded-3xl border border-theme bg-theme-surface p-6 sm:p-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-theme">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#9B5CFF] to-[#FF7043] text-white">
            <Quote className="w-5 h-5" />
          </span>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-widest text-theme-primary">
              Featured Spotlight
            </p>
            <p className="text-xs text-theme-muted">
              0{activeIndex + 1} / 0{testimonials.length} — Demo Partner Reviews
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous testimonial"
            data-cursor="hover"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-theme-strong bg-theme-primary text-theme-primary transition-colors hover:border-[#9B5CFF] hover:text-accent-purple cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next testimonial"
            data-cursor="hover"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-theme-strong bg-theme-primary text-theme-primary transition-colors hover:border-[#9B5CFF] hover:text-accent-purple cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="pt-8 min-h-[190px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <blockquote className="font-display text-2xl sm:text-3xl font-medium leading-snug text-theme-primary max-w-4xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="h-12 w-12 rounded-full object-cover border border-theme-strong"
                />
                <div>
                  <p className="font-display font-bold text-theme-primary">{current.author}</p>
                  <p className="text-sm text-theme-secondary">
                    {current.role}, {current.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {testimonials.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show testimonial ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex ? 'w-7 bg-[#9B5CFF]' : 'w-2 bg-theme-elevated'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
