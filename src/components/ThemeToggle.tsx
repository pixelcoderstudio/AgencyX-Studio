import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { motion } from 'framer-motion';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'Light Minimal' : 'Dark Creative'} mode`}
      title={`Switch to ${isDark ? 'Light Minimal' : 'Dark Creative'} mode`}
      data-cursor="hover"
      className={`relative inline-flex items-center gap-2 rounded-full border border-theme-strong bg-theme-surface px-3 py-1.5 text-xs font-medium text-theme-primary transition-colors hover:border-[#9B5CFF] cursor-pointer ${className}`}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -20, opacity: 0, scale: 0.8 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="flex items-center justify-center text-accent-purple"
      >
        {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-accent-orange" />}
      </motion.span>
      <span className="hidden sm:inline font-display tracking-wide uppercase text-[11px]">
        {isDark ? 'Dark' : 'Light'}
      </span>
    </button>
  );
};
