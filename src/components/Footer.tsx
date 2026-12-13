import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ArrowRight } from 'lucide-react';
import { FaInstagram, FaDribbble, FaBehance, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { siteConfig } from '@/config/siteConfig';
import { services } from '@/data/services';
import { copyToClipboard } from '@/utils/copyToClipboard';
import { AgencyXLogo } from './Navbar';

const socialIcons: Record<string, React.ReactNode> = {
  Instagram: <FaInstagram className="w-4 h-4" />,
  Dribbble: <FaDribbble className="w-4 h-4" />,
  Behance: <FaBehance className="w-4 h-4" />,
  LinkedIn: <FaLinkedinIn className="w-4 h-4" />,
  'X / Twitter': <FaXTwitter className="w-4 h-4" />,
};

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(siteConfig.contact.email);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
  };

  return (
    <footer className="overflow-hidden border-t border-theme bg-theme-surface pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-16 border-b border-theme">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" aria-label="AgencyX Home">
              <AgencyXLogo />
            </Link>
            <p className="text-sm sm:text-base text-theme-secondary max-w-md leading-relaxed">
              {siteConfig.tagline} We design flagship identities, high-craft digital products, and kinetic brand experiences for ambitious companies worldwide.
            </p>

            {/* Copy Email Quick Action */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="hover"
                className="inline-flex items-center gap-2.5 rounded-full border border-theme-strong bg-theme-primary px-4 py-2 text-xs font-medium text-theme-primary transition-colors hover:border-[#9B5CFF] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied {siteConfig.contact.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-accent-purple" />
                    <span>Copy: {siteConfig.contact.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Newsletter UI */}
            <div className="pt-2 max-w-md">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-theme-muted mb-3">
                Studio Dispatch (Demo UI)
              </p>
              <form onSubmit={handleNewsletterSubmit} noValidate className="flex gap-2">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                  }}
                  placeholder="you@brand.com"
                  className="flex-1 rounded-full border border-theme-strong bg-theme-primary px-4 py-2.5 text-sm text-theme-primary placeholder:text-theme-muted focus:border-[#9B5CFF] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  data-cursor="hover"
                  className="inline-flex items-center justify-center rounded-full bg-[#9B5CFF] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#7A3FE8] cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              {newsletterStatus === 'error' && (
                <p className="mt-2 text-xs text-accent-orange">Please enter a valid email address.</p>
              )}
              {newsletterStatus === 'success' && (
                <p className="mt-2 text-xs text-emerald-400">
                  Demo subscribed! Connect Mailchimp, ConvertKit, or Resend in production.
                </p>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-theme-muted">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[...siteConfig.navigation, ...siteConfig.secondaryLinks].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-theme-secondary transition-colors hover:text-accent-purple"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-theme-muted">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-theme-secondary transition-colors hover:text-accent-purple"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials Column */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-theme-muted">
              Studios & Connect
            </h3>
            <div className="space-y-3 text-sm text-theme-secondary">
              <p>
                <span className="block font-medium text-theme-primary">New York</span>
                {siteConfig.contact.studios[0].address}
              </p>
              <p>
                <span className="block font-medium text-theme-primary">London</span>
                {siteConfig.contact.studios[1].address}
              </p>
              <p className="pt-1 text-theme-primary font-medium">{siteConfig.contact.phone}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  data-cursor="hover"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-theme-strong bg-theme-primary text-theme-secondary transition-all hover:border-[#9B5CFF] hover:text-accent-purple"
                >
                  {socialIcons[social.label]}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Oversized editorial wordmark */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden pt-10 text-center"
        >
          <p className="font-display text-[clamp(4rem,21vw,21rem)] font-bold leading-[0.82] tracking-tighter text-outline">
            AgencyX
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 text-xs text-theme-muted">
          <p>{siteConfig.copyright}</p>
          <div className="flex items-center gap-6">
            <Link to="/faq" className="hover:text-theme-primary transition-colors">
              FAQ &amp; Support
            </Link>
            <Link to="/contact" className="hover:text-theme-primary transition-colors">
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
