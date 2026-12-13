import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { setScrollLock } from '@/utils/scrollLock';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './Button';
import { StudioCommandMenu } from './StudioCommandMenu';

export const AgencyXLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="10" fill="url(#ax_grad)" />
      <path
        d="M10.5 25.5L16.5 10.5H19.5L25.5 25.5H22.2L20.9 22H15.1L13.8 25.5H10.5ZM16 19.3H20L18 13.8L16 19.3Z"
        fill="white"
      />
      <defs>
        <linearGradient id="ax_grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9B5CFF" />
          <stop offset="1" stopColor="#FF7043" />
        </linearGradient>
      </defs>
    </svg>
    <span className="font-display text-xl font-bold tracking-tight text-theme-primary">
      {siteConfig.brandName}
      <span className="text-accent-purple">.</span>
    </span>
  </span>
);

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const pathnameRef = useRef(location.pathname);
  const openedPathRef = useRef(location.pathname);
  pathnameRef.current = location.pathname;

  const previousPathRef = useRef(location.pathname);

  useEffect(() => {
    if (previousPathRef.current === location.pathname) return;
    previousPathRef.current = location.pathname;
    setMobileOpen(false);
    window.requestAnimationFrame(() => document.getElementById('main-content')?.focus());
  }, [location.pathname]);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Hide while scrolling down past the hero, reveal on any upward scroll.
      if (y > lastScrollY.current + 6 && y > 320) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y < 320) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setScrollLock('mobile-navigation', mobileOpen);
    if (!mobileOpen) return;

    const frame = window.requestAnimationFrame(() => {
      menuPanelRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])')?.focus();
    });

    const onMenuKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !menuPanelRef.current) return;
      const focusable = Array.from(
        menuPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onMenuKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onMenuKeyDown);
      setScrollLock('mobile-navigation', false);
      if (openedPathRef.current === pathnameRef.current) {
        menuButtonRef.current?.focus();
      }
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[transform,padding,background-color,border-color] duration-300 focus-within:translate-y-0 ${
          hidden && !mobileOpen ? 'lg:-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'border-b border-theme backdrop-blur-xl py-3.5'
            : 'py-5'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--glass-bg)' : 'transparent',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" aria-label="AgencyX Homepage" data-cursor="hover">
            <AgencyXLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                data-cursor="hover"
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-theme-primary'
                      : 'text-theme-secondary hover:text-theme-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute bottom-0.5 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#9B5CFF] to-[#FF7043]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Responsive utility controls */}
          <div className="flex items-center gap-2.5">
            <StudioCommandMenu />
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                openedPathRef.current = location.pathname;
                setMobileOpen((prev) => !prev);
              }}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-theme-strong bg-theme-surface text-theme-primary transition-colors hover:border-[#9B5CFF] cursor-pointer lg:hidden"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Button to="/contact" size="sm" showArrow className="hidden lg:inline-flex">
              Let&apos;s Talk
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-theme-primary px-6 pt-24 pb-8 overflow-y-auto lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
            ref={menuPanelRef}
          >
            <h2 id="mobile-menu-title" className="sr-only">AgencyX navigation</h2>
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-theme-muted mb-2">
                Menu
              </p>
              {[...siteConfig.navigation, ...siteConfig.secondaryLinks].map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => {
                      openedPathRef.current = '';
                      setMobileOpen(false);
                    }}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-theme py-3.5 font-display text-2xl font-bold tracking-tight transition-colors ${
                        isActive ? 'text-accent-purple' : 'text-theme-primary'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-50" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 space-y-5 pt-6 border-t border-theme">
              <div>
                <p className="text-xs uppercase tracking-widest text-theme-muted mb-1">
                  New Business
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-display text-lg font-medium text-theme-primary hover:text-accent-purple"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <Button to="/contact" size="lg" showArrow className="w-full justify-center">
                Start a Project
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
