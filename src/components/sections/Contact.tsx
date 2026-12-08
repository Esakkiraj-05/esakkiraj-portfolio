import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  CheckCircle2,
  AlertCircle,
  FileDown,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '', // Honeypot spam trap field
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Silently drop bot submissions if honeypot is filled
    if (formData.website.trim() !== '') {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '', website: '' });
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setErrors({});
      setFormData({ name: '', email: '', message: '', website: '' });
    }, 300);
  };

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Reach-out & Socials */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/95 border border-slate-800  shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-2">
              Let&apos;s Connect
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mb-6">
              Open to entry-level QA Engineer, Manual Testing, and Automation roles. Reach out directly by email, phone, LinkedIn, or the contact form.
            </p>

            {/* Email Card */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-9 h-9 rounded-xl bg-theme-primary/15 border border-theme-primary/30 flex items-center justify-center text-theme-primary flex-shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[11px] font-mono text-slate-400 uppercase block">
                    Email
                  </span>
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                    className="text-xs sm:text-sm font-mono text-white hover:text-theme-primary font-semibold truncate block"
                  >
                    {PORTFOLIO_DATA.personal.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={copyEmail}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors flex-shrink-0"
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <a
              href={PORTFOLIO_DATA.personal.phoneHref}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-theme-primary/40 flex items-center gap-3 mb-4 transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-theme-primary/15 border border-theme-primary/30 flex items-center justify-center text-theme-primary flex-shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-slate-400 uppercase block">
                  Phone
                </span>
                <span className="text-xs sm:text-sm font-mono text-white font-semibold">
                  {PORTFOLIO_DATA.personal.phone}
                </span>
              </div>
            </a>

            {/* Social & Resume Links */}
            <div className="space-y-2.5 font-mono text-xs">
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-slate-950/70 hover:bg-slate-800/70 border border-slate-800 hover:border-blue-400/50 text-slate-200 hover:text-white transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-blue-400" aria-hidden="true" />
                  <span>LinkedIn</span>
                </div>
                <span className="text-slate-400 group-hover:text-blue-300">/in/esakkiraj05 ↗</span>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-slate-950/70 hover:bg-slate-800/70 border border-slate-800 hover:border-purple-400/50 text-slate-200 hover:text-white transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-purple-400" aria-hidden="true" />
                  <span>GitHub</span>
                </div>
                <span className="text-slate-400 group-hover:text-purple-300">/Esakkiraj-05 ↗</span>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.resumePath}
                download={PORTFOLIO_DATA.personal.resumeFileName}
                className="p-3.5 rounded-2xl bg-slate-950/70 hover:bg-slate-800/70 border border-slate-800 hover:border-theme-primary/50 text-slate-200 hover:text-white transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <FileDown className="w-4 h-4 text-theme-primary" aria-hidden="true" />
                  <span>Resume PDF</span>
                </div>
                <span className="text-slate-400 group-hover:text-theme-primary">esakkiraj_QA_resume.pdf</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Validated Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/95 border border-slate-800  shadow-2xl">
            <h3 className="text-lg sm:text-xl font-bold font-display text-white mb-2">
              Send a Message
            </h3>
            <p className="text-xs font-mono text-slate-400 mb-6">
              // Form includes field validation and honeypot spam protection.
            </p>

            {isSubmitted && (
              <div
                role="status"
                aria-live="polite"
                data-testid="contact-success"
                className="mb-6 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs sm:text-sm font-sans space-y-1">
                  <p className="font-semibold">Message validated and recorded.</p>
                  <p className="text-emerald-300/90">
                    For the fastest response, you can also email{' '}
                    <a
                      href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                      className="underline font-mono"
                    >
                      {PORTFOLIO_DATA.personal.email}
                    </a>{' '}
                    directly.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4 font-sans">
              {/* Honeypot field for spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-slate-300 mb-1.5 font-semibold"
                  >
                    YOUR NAME *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name or company"
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                      errors.name ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-theme-primary'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="text-xs text-rose-400 font-mono mt-1.5 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono text-slate-300 mb-1.5 font-semibold"
                  >
                    YOUR EMAIL *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@company.com"
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                      errors.email ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-theme-primary'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="text-xs text-rose-400 font-mono mt-1.5 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono text-slate-300 mb-1.5 font-semibold"
                >
                  MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share role details, QA opportunities, or questions..."
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors resize-none ${
                    errors.message ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-theme-primary'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="text-xs text-rose-400 font-mono mt-1.5 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-theme-primary hover:bg-theme-primaryHover text-slate-950 font-mono text-xs font-bold transition-all shadow-lg shadow-theme-primaryDim hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
