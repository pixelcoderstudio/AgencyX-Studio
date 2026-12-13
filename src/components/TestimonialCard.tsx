import React from 'react';
import { Quote } from 'lucide-react';
import { TestimonialItem } from '@/data/testimonials';

export const TestimonialCard: React.FC<{ testimonial: TestimonialItem }> = ({ testimonial }) => {
  return (
    <article className="flex h-full flex-col justify-between rounded-3xl border border-theme bg-theme-surface p-7 sm:p-8 transition-colors hover:border-[#9B5CFF]/45">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9B5CFF]/15 text-accent-purple">
            <Quote className="w-4 h-4" />
          </span>
          <span className="rounded-full border border-theme px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-theme-muted">
            {testimonial.projectTag}
          </span>
        </div>

        <blockquote className="font-display text-lg sm:text-xl font-medium leading-relaxed text-theme-primary">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
      </div>

      <div className="mt-8 flex items-center gap-3.5 pt-5 border-t border-theme">
        <img
          src={testimonial.avatar}
          alt={testimonial.author}
          className="h-11 w-11 rounded-full object-cover border border-theme-strong"
          loading="lazy"
        />
        <div>
          <p className="font-display text-sm font-bold text-theme-primary">
            {testimonial.author}
          </p>
          <p className="text-xs text-theme-secondary">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>
    </article>
  );
};
