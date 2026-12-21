import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { hrefFor } from '../hooks/useHashRouter';
import { CopyButton } from '../components/CopyButton';

interface ContactPageProps {
  navigate: (to: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

// The site has no backend, so the form hands the message to the visitor's email app.
function mailtoFor(values: FormState): string {
  const subject = values.subject.trim() || 'Portfolio inquiry';
  const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactPage({ navigate }: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Please enter your name.';
    }
    const emailTrimmed = values.email.trim();
    if (!emailTrimmed) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Please include a short message (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmitted({ ...form });
    window.location.href = mailtoFor(form);
  };

  const handleReset = () => {
    setSubmitted(null);
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  return (
    <div className="container-editorial py-12 sm:py-16">
      <div className="max-w-3xl">
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
          Contact & internship availability
        </h1>
        <p className="mt-3 text-[15.5px] text-[var(--ink-secondary)] leading-relaxed">
          {PROFILE.availability}, preferably in {PROFILE.preferredInternshipLocations}. For recruiters and research supervisors, direct email is the fastest way to reach me.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Direct Contact Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)] space-y-5">
            <div>
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Professional email</h2>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block text-[17px] font-semibold text-[var(--accent-primary)] hover:underline break-all"
              >
                {PROFILE.email}
              </a>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}?subject=Internship%20Inquiry%20%E2%80%94%20March%202027`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[13px] font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open email client</span>
                </a>
                <CopyButton value={PROFILE.email} label="Copy email" copiedLabel="Email copied" />
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)]">
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Profiles</h2>
              <ul className="mt-2 space-y-2 text-[14.5px]">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <span>GitHub — github.com/saif2bd</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <span>LinkedIn — mohammad-saiful-islam-msi</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[var(--border)]">
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Curriculum Vitae</h2>
              <p className="mt-1 text-[13.5px] text-[var(--ink-secondary)]">
                View my CV online, then print it or save it as a PDF.
              </p>
              <a
                href={hrefFor('/cv')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/cv');
                }}
                className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] text-[13.5px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View / Print CV</span>
              </a>
            </div>
          </div>

          <div className="p-5 rounded-lg bg-[var(--surface-tint)] border border-[var(--border)] text-[13.5px] text-[var(--ink-secondary)] space-y-1.5">
            <p className="font-semibold text-[var(--ink)]">Privacy note</p>
            <p>
              Personal identifiers such as phone number, student ID, and residential address are intentionally omitted from this site.
            </p>
          </div>
        </div>

        {/* Inquiry Form Column */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
            <div className="pb-5 border-b border-[var(--border)]">
              <h2 className="font-display text-2xl text-[var(--ink)]">Send an inquiry</h2>
              <p className="mt-1.5 text-[13.5px] text-[var(--ink-secondary)]">
                This opens your email app with the message filled in, ready for you to send. Nothing is stored on this site.
              </p>
            </div>

            {submitted ? (
              <div className="mt-6 space-y-4" role="status" aria-live="polite">
                <div className="p-5 rounded-md bg-[var(--accent-teal-soft)] border border-[var(--accent-teal)] text-[var(--ink)]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-teal)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-[16px] font-semibold">Your email is ready to send</h3>
                      <p className="mt-1 text-[14px] text-[var(--ink-secondary)]">
                        Thank you, {submitted.name}. Press send in your email app to finish. If it did not open, write to{' '}
                        <a
                          href={mailtoFor(submitted)}
                          className="font-semibold text-[var(--accent-primary)] underline"
                        >
                          {PROFILE.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] text-[13.5px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer"
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-[13.5px] font-semibold text-[var(--ink)] mb-1.5">
                      Name <span className="text-[var(--accent-danger)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`w-full min-h-[44px] px-3.5 rounded-md border bg-[var(--bg)] text-[14.5px] text-[var(--ink)] ${
                        errors.name ? 'border-[var(--accent-danger)]' : 'border-[var(--border-strong)]'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-[12.5px] font-medium text-[var(--accent-danger)]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-[13.5px] font-semibold text-[var(--ink)] mb-1.5">
                      Email <span className="text-[var(--accent-danger)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`w-full min-h-[44px] px-3.5 rounded-md border bg-[var(--bg)] text-[14.5px] text-[var(--ink)] ${
                        errors.email ? 'border-[var(--accent-danger)]' : 'border-[var(--border-strong)]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-[12.5px] font-medium text-[var(--accent-danger)]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-[13.5px] font-semibold text-[var(--ink)] mb-1.5">
                    Subject <span className="text-[var(--ink-muted)] font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                    placeholder="e.g. Six-month internship opportunity (March 2027)"
                    className="w-full min-h-[44px] px-3.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] text-[14.5px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[13.5px] font-semibold text-[var(--ink)] mb-1.5">
                    Message <span className="text-[var(--accent-danger)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Share details about the role, team, or research collaboration..."
                    className={`w-full p-3.5 rounded-md border bg-[var(--bg)] text-[14.5px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] ${
                      errors.message ? 'border-[var(--accent-danger)]' : 'border-[var(--border-strong)]'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-[12.5px] font-medium text-[var(--accent-danger)]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[14px] font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Open in email app
                  </button>
                  <span className="text-[12.5px] text-[var(--ink-muted)]">
                    Fields marked * are required
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
