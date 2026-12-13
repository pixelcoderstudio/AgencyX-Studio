import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, Link2, Lightbulb } from 'lucide-react';
import { FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { blogArticles } from '@/data/blog';
import { teamMembers } from '@/data/team';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { SectionHeading } from '@/components/SectionHeading';
import { BlogCard } from '@/components/BlogCard';
import { Button } from '@/components/Button';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { copyToClipboard } from '@/utils/copyToClipboard';

export const BlogDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = blogArticles.find((b) => b.slug === slug);
  const currentIndex = Math.max(0, blogArticles.findIndex((b) => b.slug === slug));
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeId, setActiveId] = useState('');

  useDocumentTitle(
    article ? article.title : 'Page Not Found',
    article?.excerpt,
    article?.featuredImage
  );

  // Highlight the table-of-contents entry for the section being read
  useEffect(() => {
    if (!article) return;
    setActiveId(article.sections[0]?.id ?? '');
    const elements = article.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [article]);

  if (!article) return <NotFoundPage />;

  const author = teamMembers.find((m) => m.slug === article.authorSlug) ?? teamMembers[0];
  const prevArticle = blogArticles[(currentIndex - 1 + blogArticles.length) % blogArticles.length];
  const nextArticle = blogArticles[(currentIndex + 1) % blogArticles.length];

  const relatedArticles = blogArticles
    .filter((b) => b.slug !== article.slug && b.category === article.category)
    .concat(blogArticles.filter((b) => b.slug !== article.slug && b.category !== article.category))
    .slice(0, 3);

  const handleCopyUrl = async () => {
    const copied = await copyToClipboard(window.location.href);
    if (copied) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <PageTransition>
      <article>
        {/* Article header */}
        <header className="border-b border-theme bg-editorial-grid pb-14 pt-12 sm:pb-16 sm:pt-16">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-theme-secondary transition-colors hover:text-accent-purple"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Journal</span>
            </Link>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full bg-[#8A4EF7] px-3.5 py-1 font-semibold uppercase tracking-wider text-white">
                  {article.category}
                </span>
                <span className="text-theme-muted">{article.date}</span>
                <span className="text-theme-muted">•</span>
                <span className="inline-flex items-center gap-1 text-theme-muted">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-theme-primary sm:text-5xl lg:text-6xl">
                {article.title}
              </h1>

              <p className="text-lg leading-relaxed text-theme-secondary sm:text-xl">{article.excerpt}</p>
            </div>

            {/* Author & share */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-theme pt-5">
              <Link to={`/team/${author.slug}`} className="group flex items-center gap-3.5">
                <img
                  src={author.portrait}
                  alt={author.name}
                  className="h-12 w-12 rounded-full border border-theme-strong object-cover"
                />
                <div>
                  <p className="font-display font-bold text-theme-primary transition-colors group-hover:text-accent-purple">
                    {author.name}
                  </p>
                  <p className="text-xs text-theme-secondary">{author.role}</p>
                </div>
              </Link>

              <div className="flex items-center gap-2" aria-label="Share this article">
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  aria-label="Copy article link"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-theme-strong bg-theme-surface px-4 py-2 text-xs font-medium text-theme-primary hover:border-[#9B5CFF]"
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Link2 className="h-3.5 w-3.5" />}
                  <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
                </button>
                <a
                  href={`https://x.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-theme-strong bg-theme-surface text-theme-primary hover:border-[#9B5CFF] hover:text-accent-purple"
                >
                  <FaXTwitter className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-theme-strong bg-theme-surface text-theme-primary hover:border-[#9B5CFF] hover:text-accent-purple"
                >
                  <FaLinkedinIn className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Featured image */}
        <div className="mx-auto -mt-4 max-w-6xl px-4 sm:-mt-6 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] overflow-hidden rounded-[2rem] border border-theme-strong bg-theme-surface">
            <img src={article.featuredImage} alt={article.title} className="h-full w-full object-cover" />
          </div>
        </div>

        {/* Body + sticky table of contents */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <aside className="lg:col-span-4">
            <div className="space-y-5 rounded-3xl border border-theme bg-theme-surface p-7 lg:sticky lg:top-28">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-accent-purple">
                Table of Contents
              </p>
              <nav aria-label="Article table of contents" className="space-y-1.5">
                {article.sections.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`block border-l-2 py-1.5 pl-3.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-[#9B5CFF] text-theme-primary'
                          : 'border-theme text-theme-secondary hover:border-[#9B5CFF] hover:text-theme-primary'
                      }`}
                    >
                      {section.heading}
                    </a>
                  );
                })}
              </nav>

              <div className="space-y-3 border-t border-theme pt-4">
                <p className="text-xs text-theme-muted">About the Author</p>
                <p className="text-xs leading-relaxed text-theme-secondary sm:text-sm">{author.bio}</p>
                <Link
                  to={`/team/${author.slug}`}
                  className="inline-block font-display text-xs font-semibold uppercase tracking-wider text-accent-purple hover:underline"
                >
                  View {author.name.split(' ')[0]}&apos;s Profile →
                </Link>
              </div>
            </div>
          </aside>

          <div className="space-y-14 lg:col-span-8">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 space-y-5">
                <h2 className="font-display text-2xl font-bold text-theme-primary sm:text-4xl">{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-[1.85] text-theme-secondary sm:text-lg">
                    {p}
                  </p>
                ))}
                {section.quote && (
                  <blockquote className="my-6 rounded-3xl border-l-4 border-[#9B5CFF] bg-theme-surface p-7 font-display text-xl font-medium text-theme-primary sm:text-2xl">
                    &ldquo;{section.quote}&rdquo;
                  </blockquote>
                )}
                {section.image && (
                  <figure className="my-8 overflow-hidden rounded-3xl border border-theme bg-theme-surface">
                    <img
                      src={section.image.url}
                      alt={section.image.caption}
                      className="aspect-[16/9] w-full object-cover"
                      loading="lazy"
                    />
                    <figcaption className="border-t border-theme px-6 py-3.5 text-xs text-theme-muted sm:text-sm">
                      {section.image.caption}
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}

            {/* Key takeaways */}
            <aside className="space-y-4 rounded-3xl border border-[#9B5CFF]/40 bg-theme-surface p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9B5CFF]/15 text-accent-purple">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold text-theme-primary sm:text-2xl">Key takeaways</h2>
              </div>
              <ul className="space-y-3">
                {article.sections.map((section) => (
                  <li key={section.id} className="flex items-start gap-3 text-sm text-theme-primary sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7043]" />
                    <span>{section.heading.replace(/^\d+\.\s*/, '')}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Author card */}
            <div className="flex flex-col gap-6 rounded-3xl border border-theme bg-theme-surface p-7 sm:flex-row sm:items-center sm:p-9">
              <img
                src={author.portrait}
                alt={author.name}
                className="h-24 w-24 shrink-0 rounded-2xl border border-theme-strong object-cover"
              />
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-theme-muted">Written by</p>
                <p className="font-display text-xl font-bold text-theme-primary">
                  {author.name} <span className="font-normal text-theme-secondary">— {author.role}</span>
                </p>
                <p className="text-sm leading-relaxed text-theme-secondary">{author.philosophy}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-theme pt-8">
              <Button to="/journal" variant="outline">
                ← Back to Journal
              </Button>
              <Button to="/contact" showArrow>
                Discuss This Topic
              </Button>
            </div>
          </div>
        </div>
      </article>

      {/* Previous / next */}
      <section className="border-t border-theme bg-theme-soft py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <Link
            to={`/journal/${prevArticle.slug}`}
            data-cursor="hover"
            className="group rounded-3xl border border-theme bg-theme-surface p-7 transition-colors hover:border-[#9B5CFF]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-theme-muted">
              <ArrowLeft className="h-3.5 w-3.5" /> Previous Essay
            </span>
            <p className="mt-2 font-display text-lg font-bold leading-snug text-theme-primary transition-colors group-hover:text-accent-purple sm:text-xl">
              {prevArticle.title}
            </p>
          </Link>
          <Link
            to={`/journal/${nextArticle.slug}`}
            data-cursor="hover"
            className="group rounded-3xl border border-theme bg-theme-surface p-7 text-right transition-colors hover:border-[#9B5CFF]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-theme-muted">
              Next Essay <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-2 font-display text-lg font-bold leading-snug text-theme-primary transition-colors group-hover:text-accent-purple sm:text-xl">
              {nextArticle.title}
            </p>
          </Link>
        </div>
      </section>

      {/* Related articles */}
      <section className="border-t border-theme py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Continue Reading" title="Related" highlight="essays." />
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {relatedArticles.map((art, idx) => (
              <BlogCard key={art.id} article={art} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
