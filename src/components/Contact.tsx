import { Check, Copy, Download, Loader2, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Tile } from './Tile';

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

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (values.message.trim().length < 15) {
    errors.message = 'Please include a message of at least 15 characters.';
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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

    setTimeout(() => {
      const subject = encodeURIComponent(form.subject.trim());
      const body = encodeURIComponent(
        `Hi Chakshu,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus('success');
    }, 300);
  };

  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <p className="lbl">Contact</p>
        <h2 className="vh" id="contact-h">
          Get in touch
        </h2>

        <a className="big" href={`mailto:${PROFILE.email}`} data-text="Get in touch">
          Get in touch
        </a>

        <div className="contact__grid">
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div className="links">
              <a className="ulink" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <a
                className="ulink"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon />
                <span>{PROFILE.linkedinHandle}</span>
              </a>
              <a
                className="ulink"
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon />
                <span>{PROFILE.githubHandle}</span>
              </a>
            </div>

            <div className="cta">
              <button type="button" onClick={handleCopyEmail} className="btn">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Email copied' : 'Copy email'}</span>
              </button>
              <a
                className="btn btn--fill"
                href={PROFILE.resumePath}
                download="Chakshu_Shetty_Resume.pdf"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <Tile className="rv" ariaLabelledBy="form-heading">
            <p className="lbl" id="form-heading">
              Send a message
            </p>

            {status === 'success' ? (
              <div role="status" style={{ display: 'grid', gap: '1rem', paddingBlock: '1rem' }}>
                <p style={{ color: 'var(--text)', fontWeight: 600 }}>
                  Email draft prepared for {PROFILE.email}.
                </p>
                <p>Your default email client has been opened with your message pre-filled.</p>
                <button
                  type="button"
                  className="btn"
                  style={{ justifySelf: 'start' }}
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setErrors({});
                    setStatus('idle');
                  }}
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form className="cform" onSubmit={handleSubmit} noValidate>
                <div className="cform__row">
                  <div className="field">
                    <label htmlFor="c-name">Name</label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Your name"
                    />
                    {errors.name ? (
                      <span role="alert" className="field__err">
                        {errors.name}
                      </span>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="c-email">Email</label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@company.com"
                    />
                    {errors.email ? (
                      <span role="alert" className="field__err">
                        {errors.email}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="c-subject">Subject</label>
                  <input
                    id="c-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, subject: e.target.value }));
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    placeholder="PM internship, AI product build, or inquiry"
                  />
                  {errors.subject ? (
                    <span role="alert" className="field__err">
                      {errors.subject}
                    </span>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="c-message">Message</label>
                  <textarea
                    id="c-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share details about the role or conversation..."
                  />
                  {errors.message ? (
                    <span role="alert" className="field__err">
                      {errors.message}
                    </span>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn btn--fill"
                  style={{ justifySelf: 'start' }}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={16} />
                      <span>Preparing...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </Tile>
        </div>
      </div>
    </section>
  );
}
