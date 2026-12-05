import { Check, CheckCircle2, Copy, Download, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PROFILE } from '../../data/portfolioData';
import { Magnetic } from '../animations/Magnetic';
import { GitHubIcon, LinkedInIcon } from '../shared/BrandIcons';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = { name: '', email: '', subject: '', message: '' };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter at least 2 characters.';
  if (!EMAIL_REGEX.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Enter a short subject.';
  if (values.message.trim().length < 15) errors.message = 'Write at least 15 characters.';
  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    window.setTimeout(() => {
      const subject = encodeURIComponent(form.subject.trim());
      const body = encodeURIComponent(
        `Hi Chakshu,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
    }, 300);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="warm-card-elevated rounded-3xl p-6 sm:p-8 lg:col-span-5">
        <h3 className="font-display text-xl font-bold text-slate-950">Direct Contact Channels</h3>
        <p className="mt-2 text-sm text-slate-600">
          Open to software engineering, AI product, and product management internships or global graduate opportunities.
        </p>

        <div className="mt-6 space-y-3.5">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/95 p-3.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-800 hover:text-blue-700"
            >
              <Mail className="h-4 w-4 shrink-0 text-blue-700" />
              <span className="truncate">{PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-300 bg-[#faf8f5] px-2.5 py-1 font-mono text-[11px] text-slate-700 hover:border-blue-600 hover:text-blue-700"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/95 p-3.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-400 hover:text-blue-700"
          >
            <LinkedInIcon className="h-4 w-4 shrink-0 text-blue-700" />
            <span>{PROFILE.linkedinHandle}</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/95 p-3.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-400 hover:text-blue-700"
          >
            <GitHubIcon className="h-4 w-4 shrink-0 text-blue-700" />
            <span>{PROFILE.githubHandle}</span>
          </a>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/95 p-3.5 text-sm text-slate-600">
            <MapPin className="h-4 w-4 shrink-0 text-violet-700" />
            <span>{PROFILE.location}</span>
          </div>

          <a
            href={PROFILE.resumePath}
            download="Chakshu_Shetty_Resume.pdf"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-blue-700"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume PDF</span>
          </a>
        </div>
      </div>

      <div className="warm-card-elevated rounded-3xl p-6 sm:p-8 lg:col-span-7">
        {status === 'sent' ? (
          <div role="status" className="py-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-slate-950">Email Draft Ready</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              Your system email client has been opened with a pre-filled message addressed to{' '}
              <span className="font-mono text-blue-700">{PROFILE.email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_FORM);
                setErrors({});
                setStatus('idle');
              }}
              className="mt-6 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600"
            >
              Compose Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="f-name" className="block font-mono text-xs font-medium text-slate-700 uppercase">
                  Name
                </label>
                <input
                  id="f-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, name: e.target.value }));
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Recruiter or Hiring Manager"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-600"
                />
                {errors.name ? (
                  <p role="alert" className="mt-1 font-mono text-xs text-rose-600">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="f-email" className="block font-mono text-xs font-medium text-slate-700 uppercase">
                  Email
                </label>
                <input
                  id="f-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, email: e.target.value }));
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-600"
                />
                {errors.email ? (
                  <p role="alert" className="mt-1 font-mono text-xs text-rose-600">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="f-subject" className="block font-mono text-xs font-medium text-slate-700 uppercase">
                Subject
              </label>
              <input
                id="f-subject"
                type="text"
                value={form.subject}
                onChange={(e) => {
                  setForm((p) => ({ ...p, subject: e.target.value }));
                  if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                }}
                aria-invalid={Boolean(errors.subject)}
                placeholder="Software Engineering / AI Product / PM Internship"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-600"
              />
              {errors.subject ? (
                <p role="alert" className="mt-1 font-mono text-xs text-rose-600">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="f-message" className="block font-mono text-xs font-medium text-slate-700 uppercase">
                Message
              </label>
              <textarea
                id="f-message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm((p) => ({ ...p, message: e.target.value }));
                  if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                placeholder="Share opportunity details, team, or collaboration ideas..."
                className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-600"
              />
              {errors.message ? (
                <p role="alert" className="mt-1 font-mono text-xs text-rose-600">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[11px] text-slate-500">
                Validates locally and opens a pre-filled email via your mail client.
              </p>

              <Magnetic>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Opening...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send via Email</span>
                    </>
                  )}
                </button>
              </Magnetic>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
