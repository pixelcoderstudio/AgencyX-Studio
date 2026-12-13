import React, { useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { FaInstagram, FaDribbble, FaBehance, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { siteConfig } from '@/config/siteConfig';
import { faqs } from '@/data/faqs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PageTransition } from '@/components/PageTransition';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ContactForm } from '@/components/ContactForm';
import { FAQAccordion } from '@/components/FAQAccordion';
import { copyToClipboard } from '@/utils/copyToClipboard';

const socialIcons: Record<string, React.ReactNode> = {
  Instagram: <FaInstagram className="w-4 h-4" />,
  Dribbble: <FaDribbble className="w-4 h-4" />,
  Behance: <FaBehance className="w-4 h-4" />,
  LinkedIn: <FaLinkedinIn className="w-4 h-4" />,
  'X / Twitter': <FaXTwitter className="w-4 h-4" />,
};

export const ContactPage: React.FC = () => {
  useDocumentTitle(
    'Contact & Start a Project',
    'Start a brand strategy, UI/UX design, or custom React development engagement with AgencyX.'
  );
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(siteConfig.contact.email);
    if (success) {
      setCopied(true);
      setCopyFailed(false);
      setTimeout(() => setCopied(false), 2200);
    } else {
      setCopyFailed(true);
    }
  };

  return (
    <PageTransition>
      {/* Hero */}
      <PageHero
        eyebrow="New Business & Inquiries" title="Let's build something" highlight="unforgettable." description="Share your goals, timeline, and scope below. Our directors review every inquiry and respond within one business day." ghostWord="HELLO"
      >
        <a
          href={`mailto:${siteConfig.contact.email}`}
          data-cursor="hover"
          className="group inline-flex max-w-full items-center gap-3 break-all font-display text-[clamp(1.5rem,5.2vw,4.75rem)] font-bold leading-none tracking-tight text-theme-primary transition-colors hover:text-accent-purple"
        >
          {siteConfig.contact.email}
          <ArrowUpRight className="h-[0.6em] w-[0.6em] shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </a>
      </PageHero>

      {/* Main Contact Grid */}
      <section className="py-16 sm:py-24 border-b border-theme">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Studio Details Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Contact Card */}
            <div className="rounded-3xl border border-theme bg-theme-surface p-7 sm:p-8 space-y-6">
              <h2 className="font-display text-2xl font-bold text-theme-primary">
                Direct Channels
              </h2>

              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3 rounded-2xl border border-theme bg-theme-primary p-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-accent-purple mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-theme-muted">Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-display font-semibold text-theme-primary hover:text-accent-purple"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy studio email"
                    className="inline-flex items-center gap-1.5 rounded-full border border-theme-strong px-3 py-1.5 text-xs font-medium text-theme-primary hover:border-[#9B5CFF] cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                {copyFailed && (
                  <p role="status" className="-mt-2 text-xs text-accent-orange">
                    Clipboard access is unavailable. Select the email address above to copy it.
                  </p>
                )}

                <div className="flex items-start gap-3 rounded-2xl border border-theme bg-theme-primary p-4">
                  <Phone className="w-5 h-5 text-accent-orange mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-theme-muted">Phone</p>
                    <p className="font-display font-semibold text-theme-primary">
                      {siteConfig.contact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-theme bg-theme-primary p-4">
                  <Clock className="w-5 h-5 text-accent-purple mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-theme-muted">
                      Business Hours
                    </p>
                    <p className="font-display font-semibold text-theme-primary">
                      {siteConfig.contact.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Studio Locations (Editable Sample Content) */}
            <div className="rounded-3xl border border-theme bg-theme-surface p-7 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-theme-primary">Locations</h2>
                <span className="text-[11px] uppercase tracking-wider text-theme-muted">
                  Editable Demo Info
                </span>
              </div>
              <div className="space-y-4">
                {siteConfig.contact.studios.map((studio) => (
                  <div
                    key={studio.city}
                    className="rounded-2xl border border-theme bg-theme-primary p-4 space-y-1"
                  >
                    <div className="flex items-center gap-2 font-display font-bold text-theme-primary">
                      <MapPin className="w-4 h-4 text-accent-orange" />
                      <span>{studio.city}</span>
                    </div>
                    <p className="text-sm text-theme-secondary">{studio.address}</p>
                    <p className="text-[11px] text-theme-muted">{studio.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-3xl border border-theme bg-theme-surface p-7 sm:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-theme-primary">Follow Studio</h2>
              <div className="flex flex-wrap gap-2.5">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-theme-strong bg-theme-primary px-4 py-2 text-xs font-medium text-theme-primary hover:border-[#9B5CFF] hover:text-accent-purple transition-colors"
                  >
                    {socialIcons[social.label]}
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact FAQs */}
      <section className="py-20 sm:py-24 bg-theme-soft">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Before You Reach Out"
            title="Quick studio"
            highlight="FAQs."
            align="center"
          />
          <FAQAccordion items={faqs.slice(0, 5)} />
        </div>
      </section>
    </PageTransition>
  );
};
