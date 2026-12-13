import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { Button } from './Button';

interface FormValues {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  description?: string;
}

const projectTypes = [
  'Brand Strategy & Identity',
  'UI/UX Product Design',
  'Custom Website Development',
  'Digital Marketing & Launch',
  'Creative Direction & Motion',
  'Full-Stack Studio Partnership',
];

const budgetRanges = [
  '$15k – $25k',
  '$25k – $50k',
  '$50k – $100k',
  '$100k+',
];

export const ContactForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email)) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!values.projectType) {
      nextErrors.projectType = 'Select a primary service area.';
    }
    if (!values.budget) {
      nextErrors.budget = 'Select an estimated budget range.';
    }
    if (values.description.trim().length < 20) {
      nextErrors.description = 'Tell us a bit about your project (minimum 20 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      company: '',
      projectType: '',
      budget: '',
      description: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#9B5CFF]/50 bg-theme-surface p-8 sm:p-10 space-y-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9B5CFF]/15 text-accent-purple">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <div className="space-y-3">
          <span className="inline-block rounded-full border border-[#FF7043]/40 bg-[#FF7043]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-accent-orange">
            Frontend Demo Confirmation
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-theme-primary">
            Brief validated &amp; previewed, {values.name}.
          </h3>
          <p className="text-sm sm:text-base text-theme-secondary leading-relaxed">
            Because AgencyX Studio is a pure frontend template with zero backend dependencies, no real email has been transmitted. Template buyers can connect{' '}
            <strong className="text-theme-primary">Formspree, EmailJS, Web3Forms, or their own API endpoint</strong> inside{' '}
            <code className="rounded bg-theme-elevated px-1.5 py-0.5 text-xs text-accent-purple">
              src/components/ContactForm.tsx
            </code>{' '}
            in minutes.
          </p>
        </div>

        <div className="rounded-2xl border border-theme bg-theme-primary p-5 text-xs sm:text-sm text-theme-secondary space-y-1.5">
          <p>
            <strong className="text-theme-primary">Scope:</strong> {values.projectType}
          </p>
          <p>
            <strong className="text-theme-primary">Budget:</strong> {values.budget}
          </p>
          {values.company && (
            <p>
              <strong className="text-theme-primary">Company:</strong> {values.company}
            </p>
          )}
        </div>

        <Button onClick={handleReset} variant="outline">
          Submit Another Demo Brief
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-theme bg-theme-surface p-7 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-theme-secondary">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={values.name}
            onChange={(e) => {
              setValues({ ...values, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="Alex Morgan"
            className="w-full rounded-2xl border border-theme-strong bg-theme-primary px-4 py-3.5 text-sm text-theme-primary placeholder:text-theme-muted focus:border-[#9B5CFF] focus:outline-none"
          />
          {errors.name && (
            <p className="flex items-center gap-1.5 text-xs text-accent-orange">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-theme-secondary">
            Work Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => {
              setValues({ ...values, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="alex@company.com"
            className="w-full rounded-2xl border border-theme-strong bg-theme-primary px-4 py-3.5 text-sm text-theme-primary placeholder:text-theme-muted focus:border-[#9B5CFF] focus:outline-none"
          />
          {errors.email && (
            <p className="flex items-center gap-1.5 text-xs text-accent-orange">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Company */}
      <div className="space-y-2">
        <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-theme-secondary">
          Company / Organization
        </label>
        <input
          id="contact-company"
          type="text"
          value={values.company}
          onChange={(e) => setValues({ ...values, company: e.target.value })}
          placeholder="Acme Creative Labs"
          className="w-full rounded-2xl border border-theme-strong bg-theme-primary px-4 py-3.5 text-sm text-theme-primary placeholder:text-theme-muted focus:border-[#9B5CFF] focus:outline-none"
        />
      </div>

      {/* Project Type */}
      <div className="space-y-2.5">
        <span className="block text-xs font-semibold uppercase tracking-wider text-theme-secondary">
          Project Type *
        </span>
        <div className="flex flex-wrap gap-2.5">
          {projectTypes.map((type) => {
            const active = values.projectType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setValues({ ...values, projectType: type });
                  if (errors.projectType) setErrors({ ...errors, projectType: undefined });
                }}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-[#9B5CFF] bg-[#8A4EF7] text-white'
                    : 'border-theme-strong bg-theme-primary text-theme-secondary hover:border-[#9B5CFF] hover:text-theme-primary'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
        {errors.projectType && (
          <p className="flex items-center gap-1.5 text-xs text-accent-orange">
            <AlertCircle className="w-3.5 h-3.5" />
            {errors.projectType}
          </p>
        )}
      </div>

      {/* Budget Range */}
      <div className="space-y-2.5">
        <span className="block text-xs font-semibold uppercase tracking-wider text-theme-secondary">
          Estimated Budget (Demo Ranges) *
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {budgetRanges.map((range) => {
            const active = values.budget === range;
            return (
              <button
                key={range}
                type="button"
                onClick={() => {
                  setValues({ ...values, budget: range });
                  if (errors.budget) setErrors({ ...errors, budget: undefined });
                }}
                className={`rounded-2xl border px-3 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'border-[#FF7043] bg-[#FF7043] text-[#090909]'
                    : 'border-theme-strong bg-theme-primary text-theme-secondary hover:border-[#FF7043] hover:text-theme-primary'
                }`}
              >
                {range}
              </button>
            );
          })}
        </div>
        {errors.budget && (
          <p className="flex items-center gap-1.5 text-xs text-accent-orange">
            <AlertCircle className="w-3.5 h-3.5" />
            {errors.budget}
          </p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <label htmlFor="contact-description" className="block text-xs font-semibold uppercase tracking-wider text-theme-secondary">
          Project Goals &amp; Timeline *
        </label>
        <textarea
          id="contact-description"
          rows={5}
          value={values.description}
          onChange={(e) => {
            setValues({ ...values, description: e.target.value });
            if (errors.description) setErrors({ ...errors, description: undefined });
          }}
          placeholder="Share your vision, key deliverables, and ideal launch window..."
          className="w-full rounded-2xl border border-theme-strong bg-theme-primary px-4 py-3.5 text-sm text-theme-primary placeholder:text-theme-muted focus:border-[#9B5CFF] focus:outline-none resize-none"
        />
        {errors.description && (
          <p className="flex items-center gap-1.5 text-xs text-accent-orange">
            <AlertCircle className="w-3.5 h-3.5" />
            {errors.description}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-theme-muted">
          Demo frontend form validation. No data leaves your browser.
        </p>
        <Button type="submit" size="lg" className="gap-2">
          <span>Send Project Brief</span>
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
};
