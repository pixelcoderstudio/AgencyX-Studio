import React from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { Button } from '@/components/Button';

export const NotFoundPage: React.FC = () => {
  useDocumentTitle('Page Not Found', 'The page you are looking for does not exist.');

  return (
    <PageTransition>
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-editorial-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9B5CFF]/20 blur-[130px]"
        />
        <div className="relative mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p
            aria-hidden="true"
            className="font-display text-[clamp(7rem,28vw,22rem)] font-bold leading-[0.85] tracking-tighter text-outline"
          >
            404
          </p>
          <div className="-mt-4 space-y-5 sm:-mt-10">
            <h1 className="font-display text-3xl font-bold tracking-tight text-theme-primary sm:text-5xl">
              This page wandered off the <span className="text-gradient-agency">canvas.</span>
            </h1>
            <p className="mx-auto max-w-lg text-base text-theme-secondary sm:text-lg">
              The link may be broken or the page may have moved. Let&apos;s get you back to the good stuff.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              <Button to="/" size="lg" showArrow>
                Back to Homepage
              </Button>
              <Button to="/work" variant="outline" size="lg">
                Browse Our Work
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
