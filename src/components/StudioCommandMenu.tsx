import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { blogArticles } from '@/data/blog';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { teamMembers } from '@/data/team';
import { setScrollLock } from '@/utils/scrollLock';

interface CommandItem {
  label: string;
  description: string;
  group: string;
  path: string;
}

const commandItems: CommandItem[] = [
  ...siteConfig.navigation.map((item) => ({
    label: item.label,
    description: `Open the ${item.label.toLowerCase()} page`,
    group: 'Pages',
    path: item.path,
  })),
  ...siteConfig.secondaryLinks.map((item) => ({
    label: item.label,
    description: `Open ${item.label.toLowerCase()}`,
    group: 'Pages',
    path: item.path,
  })),
  ...services.map((item) => ({
    label: item.title,
    description: item.shortDescription,
    group: 'Services',
    path: `/services/${item.slug}`,
  })),
  ...projects.map((item) => ({
    label: item.title,
    description: `${item.category} · ${item.industry}`,
    group: 'Selected work',
    path: `/work/${item.slug}`,
  })),
  ...teamMembers.map((item) => ({
    label: item.name,
    description: item.role,
    group: 'People',
    path: `/team/${item.slug}`,
  })),
  ...blogArticles.map((item) => ({
    label: item.title,
    description: `${item.category} · ${item.readTime}`,
    group: 'Journal',
    path: `/journal/${item.slug}`,
  })),
];

const shortcutLabel = () => {
  if (typeof navigator === 'undefined') return 'Ctrl K';
  return /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
};

export const StudioCommandMenu: React.FC = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return commandItems.filter((item) => item.group === 'Pages');

    return commandItems
      .map((item, index) => {
        const label = item.label.toLowerCase();
        const description = item.description.toLowerCase();
        const group = item.group.toLowerCase();
        const score = label === term ? 10 : label.startsWith(term) ? 7 : label.includes(term) ? 5 : description.includes(term) ? 2 : group.includes(term) ? 1 : 0;
        return { item, index, score };
      })
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, 9)
      .map((result) => result.item);
  }, [query]);

  const openMenu = () => {
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery('');
    setActiveIndex(0);
    setOpen(true);
  };

  const closeMenu = () => {
    setOpen(false);
    setQuery('');
    window.setTimeout(() => previousFocus.current?.focus(), 0);
  };

  const chooseItem = (item: CommandItem) => {
    setOpen(false);
    setQuery('');
    navigate(item.path);
  };

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) {
          closeMenu();
        } else {
          openMenu();
        }
      }

      if (event.key === 'Escape' && open) {
        event.preventDefault();
        closeMenu();
      }

      if (event.key === 'Tab' && open && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'input:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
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
      }
    };

    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, [open]);

  useEffect(() => {
    setScrollLock('command-menu', open);
    if (open) {
      const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => {
        window.cancelAnimationFrame(frame);
        setScrollLock('command-menu', false);
      };
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => (results.length ? (current + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => (results.length ? (current - 1 + results.length) % results.length : 0));
    } else if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault();
      chooseItem(results[activeIndex]);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-label={`Quick jump. Shortcut ${shortcutLabel()}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="hidden lg:inline-flex items-center gap-2 rounded-full border border-theme-strong bg-theme-surface px-3.5 py-2 text-xs text-theme-secondary transition-colors hover:border-[#9B5CFF] hover:text-theme-primary cursor-pointer"
      >
        <Search className="h-3.5 w-3.5" />
        <span>Quick jump</span>
        <kbd className="ml-1 rounded border border-theme px-1.5 py-0.5 font-sans text-[10px] text-theme-muted">
          {shortcutLabel()}
        </kbd>
      </button>
      <button
        type="button"
        onClick={openMenu}
        aria-label="Search AgencyX pages, work, services and people"
        aria-haspopup="dialog"
        aria-expanded={open}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-theme-strong bg-theme-surface text-theme-primary transition-colors hover:border-[#9B5CFF] lg:hidden cursor-pointer"
      >
        <Search className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-start justify-center bg-black/65 px-4 pb-8 pt-[12vh] backdrop-blur-sm sm:pt-[16vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.18 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeMenu();
            }}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="command-menu-title"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-theme-strong bg-theme-primary shadow-2xl"
            >
              <h2 id="command-menu-title" className="sr-only">AgencyX Quick Jump</h2>
              <div className="flex items-center gap-3 border-b border-theme px-5 sm:px-6">
                <Search className="h-5 w-5 shrink-0 text-accent-purple" />
                <input
                  ref={inputRef}
                  type="search"
                  role="combobox"
                  aria-label="Search pages, services, projects, articles and people"
                  aria-expanded="true"
                  aria-controls="command-results"
                  aria-activedescendant={results[activeIndex] ? `command-option-${activeIndex}` : undefined}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Search pages, work, services, people..."
                  className="h-[4.5rem] min-w-0 flex-1 bg-transparent text-base text-theme-primary outline-none placeholder:text-theme-muted sm:text-lg"
                />
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close quick jump"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-theme text-theme-muted transition-colors hover:border-[#9B5CFF] hover:text-theme-primary cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[min(55vh,28rem)] overflow-y-auto p-3" id="command-results" role="listbox" aria-label="Quick jump results">
                {results.length ? (
                  <div className="space-y-1">
                    {results.map((item, index) => (
                      <button
                        key={`${item.group}-${item.path}`}
                        id={`command-option-${index}`}
                        type="button"
                        role="option"
                        aria-selected={activeIndex === index}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => chooseItem(item)}
                        className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors cursor-pointer ${
                          activeIndex === index ? 'bg-theme-elevated' : 'hover:bg-theme-soft'
                        }`}
                      >
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${activeIndex === index ? 'border-[#9B5CFF]/50 bg-[#9B5CFF]/15 text-accent-purple' : 'border-theme bg-theme-surface text-theme-muted'}`}>
                          <span className="font-display text-xs font-bold uppercase">{item.group.slice(0, 2)}</span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-display text-sm font-semibold text-theme-primary sm:text-base">{item.label}</span>
                          <span className="mt-0.5 block truncate text-xs text-theme-secondary">{item.description}</span>
                        </span>
                        <span className="hidden shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-theme-muted sm:inline-flex">
                          {item.group}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-5 py-12 text-center">
                    <p className="font-display text-lg font-semibold text-theme-primary">Nothing on the canvas yet.</p>
                    <p className="mt-1 text-sm text-theme-secondary">Try a service, project, person, or page name.</p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-theme px-5 py-3 text-[11px] text-theme-muted sm:px-6">
                <span>Studio Quick Jump</span>
                <span className="flex items-center gap-3">
                  <span><kbd className="rounded border border-theme px-1">↑</kbd> <kbd className="rounded border border-theme px-1">↓</kbd> navigate</span>
                  <span><kbd className="rounded border border-theme px-1">↵</kbd> open</span>
                  <span><kbd className="rounded border border-theme px-1">esc</kbd> close</span>
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};