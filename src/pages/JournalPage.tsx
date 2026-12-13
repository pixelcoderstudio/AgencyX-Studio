import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { blogArticles, blogCategories, BlogCategory } from '@/data/blog';
import { teamMembers } from '@/data/team';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { PageHero } from '@/components/PageHero';
import { BlogCard } from '@/components/BlogCard';
import { Button } from '@/components/Button';

const ITEMS_PER_PAGE = 6;

export const JournalPage: React.FC = () => {
  useDocumentTitle(
    'Journal & Insights',
    'Essays on brand strategy, typography, UI/UX design systems, creative direction, and modern frontend engineering from AgencyX.'
  );
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const featuredArticle = blogArticles[0];
  const featuredAuthor =
    teamMembers.find((m) => m.slug === featuredArticle.authorSlug) ?? teamMembers[0];

  const filteredArticles = useMemo(() => {
    return blogArticles.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));
  const paginatedArticles = filteredArticles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategoryClick = (cat: 'All' | BlogCategory) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
  };

  return (
    <PageTransition>
      {/* Journal Hero */}
      <PageHero
        eyebrow={`AgencyX Journal (${blogArticles.length} Essays)`} title="Ideas on design, strategy &" highlight="digital craft." description="Field notes from our directors, strategists, and engineers on building standout digital brands." ghostWord="JOURNAL"
      >
        {/* Featured Article */}
          <article className="group overflow-hidden rounded-[2rem] border border-theme-strong bg-theme-surface grid grid-cols-1 lg:grid-cols-12">
            <Link
              to={`/journal/${featuredArticle.slug}`}
              className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-theme-elevated"
              data-cursor="hover"
            >
              <img
                src={featuredArticle.featuredImage}
                alt={featuredArticle.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-5 left-5 rounded-full bg-[#FF7043] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#090909]">
                Featured Essay
              </span>
            </Link>

            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-theme-muted">
                  <span className="font-semibold uppercase tracking-wider text-accent-purple">
                    {featuredArticle.category}
                  </span>
                  <span>•</span>
                  <span>{featuredArticle.date}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {featuredArticle.readTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-theme-primary">
                  <Link
                    to={`/journal/${featuredArticle.slug}`}
                    className="hover:text-accent-purple transition-colors"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>
                <p className="text-base text-theme-secondary leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-theme flex items-center justify-between gap-4">
                <Link
                  to={`/team/${featuredAuthor.slug}`}
                  className="flex items-center gap-3"
                >
                  <img
                    src={featuredAuthor.portrait}
                    alt={featuredAuthor.name}
                    className="h-10 w-10 rounded-full object-cover border border-theme-strong"
                  />
                  <div>
                    <p className="text-sm font-semibold text-theme-primary">{featuredAuthor.name}</p>
                    <p className="text-xs text-theme-muted">{featuredAuthor.role}</p>
                  </div>
                </Link>
                <Button to={`/journal/${featuredArticle.slug}`} size="sm" showArrow>
                  Read
                </Button>
              </div>
            </div>
          </article>
      </PageHero>

      {/* Search, Filters, Grid & Pagination */}
      <section className="py-16 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-theme">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Journal categories">
              {blogCategories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryClick(cat)}
                    data-cursor="hover"
                    className={`rounded-full px-4 py-2 font-display text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#8A4EF7] text-white'
                        : 'border border-theme-strong bg-theme-surface text-theme-secondary hover:border-[#9B5CFF] hover:text-theme-primary'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-theme-muted" />
              <label htmlFor="journal-search" className="sr-only">
                Search journal articles
              </label>
              <input
                id="journal-search"
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search essays or topics..."
                className="w-full rounded-full border border-theme-strong bg-theme-surface pl-11 pr-4 py-2.5 text-sm text-theme-primary placeholder:text-theme-muted focus:border-[#9B5CFF] focus:outline-none"
              />
            </div>
          </div>

          {/* Results Grid */}
          {paginatedArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {paginatedArticles.map((article, idx) => (
                <BlogCard key={article.id} article={article} index={idx} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-theme bg-theme-surface p-12 text-center space-y-4">
              <p className="font-display text-2xl font-bold text-theme-primary">
                No articles match &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-sm text-theme-secondary">
                Try another keyword or reset category filters.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-theme-strong bg-theme-surface text-theme-primary disabled:opacity-40 hover:border-[#9B5CFF] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-10 w-10 rounded-full font-display text-sm font-semibold transition-colors cursor-pointer ${
                    currentPage === page
                      ? 'bg-[#8A4EF7] text-white'
                      : 'border border-theme-strong bg-theme-surface text-theme-secondary hover:border-[#9B5CFF]'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-theme-strong bg-theme-surface text-theme-primary disabled:opacity-40 hover:border-[#9B5CFF] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-theme-strong bg-theme-surface p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-purple">
                Monthly Studio Notes (Demo UI)
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-theme-primary">
                Curated thinking, zero spam.
              </h2>
              <p className="text-sm sm:text-base text-theme-secondary">
                Receive our latest case studies, design system essays, and typography dispatches once a month.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <form onSubmit={handleNewsletter} noValidate className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="journal-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="journal-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                  }}
                  placeholder="name@studio.com"
                  className="flex-1 rounded-full border border-theme-strong bg-theme-primary px-5 py-3 text-sm text-theme-primary placeholder:text-theme-muted focus:border-[#9B5CFF] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9B5CFF] px-6 py-3 font-display text-sm font-semibold text-white hover:bg-[#7A3FE8] transition-colors cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              {newsletterStatus === 'error' && (
                <p className="text-xs text-accent-orange">Please enter a valid email address.</p>
              )}
              {newsletterStatus === 'success' && (
                <p className="text-xs text-emerald-400">
                  Demo confirmed! Connect your preferred email marketing webhook in production.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
