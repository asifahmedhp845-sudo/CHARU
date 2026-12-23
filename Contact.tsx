import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowUpRight, Check, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { useReveal } from '@/lib/useReveal';
import { SectionHeader } from '@/components/SectionHeader';

type FormState = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;

/** Very long mailto: links are silently dropped by some mail apps. */
const MESSAGE_LIMIT = 1500;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (form.message.trim().length < 10)
    errors.message = 'Please write a few more words (at least 10 characters).';
  return errors;
}

/**
 * Builds a mailto: draft. The form does NOT claim to send or store anything —
 * it hands the message to the visitor's own email app, addressed to Asif.
 * A real backend (e.g. an edge function + database) can replace this later
 * by swapping out `composeMailto`.
 */
function composeMailto(form: FormState): string {
  const subject = `Portfolio inquiry from ${form.name.trim()}`;
  const body = [
    `Hi Asif,`,
    ``,
    form.message.trim(),
    ``,
    `— ${form.name.trim()}`,
    `${form.email.trim()}`,
  ]
    .join('\n')
    // mailto bodies need CRLF line breaks (RFC 6068).
    .replace(/\r?\n/g, '\r\n');
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact() {
  const ref = useReveal<HTMLElement>();
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const mailtoHref = useMemo(() => composeMailto(form), [form]);

  const update = (field: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    if (submitted) setSubmitted(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      setSubmitted(false);
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    setSubmitted(true);
    // Hand the validated message to the visitor's email client.
    window.location.href = mailtoHref;
  };

  return (
    <section id="contact" ref={ref} className="section bg-mist">
      <div className="container-page">
        <div data-reveal>
          <SectionHeader
            index="05"
            label="Contact"
            title={
              <>
                Let&rsquo;s Create Something <em className="text-accent-ink">Different.</em>
              </>
            }
            intro="Have an interesting idea or want to collaborate? Let’s create something meaningful."
          />
        </div>

        <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Direct channels */}
          <div data-reveal="0.1" className="min-w-0 lg:col-span-4">
            <ul className="border-t border-line-strong">
              <ContactRow
                icon={<Mail size={16} strokeWidth={1.5} />}
                label="Email"
                value={PROFILE.email}
                href={`mailto:${PROFILE.email}`}
                external={false}
              />
              <ContactRow
                icon={<Phone size={16} strokeWidth={1.5} />}
                label="Phone"
                value={PROFILE.phoneDisplay}
                href={`tel:${PROFILE.phone}`}
                external={false}
              />
              <ContactRow
                icon={<Github size={16} strokeWidth={1.5} />}
                label="GitHub"
                value={PROFILE.githubHandle}
                href={PROFILE.github}
                external
              />
              <ContactRow
                icon={<Linkedin size={16} strokeWidth={1.5} />}
                label="LinkedIn"
                value={PROFILE.linkedinHandle}
                href={PROFILE.linkedin}
                external
              />
            </ul>
            <p className="mt-6 text-[13px] leading-6 text-body">
              The contact form opens a pre-filled email in your own mail app — nothing is collected
              or stored on this site.
            </p>
          </div>

          {/* Form */}
          <div data-reveal="0.2" className="lg:col-span-7 lg:col-start-6">
            <form onSubmit={onSubmit} noValidate className="panel p-6 sm:p-10">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  id="contact-name"
                  label="Your Name"
                  value={form.name}
                  onChange={update('name')}
                  error={errors.name}
                  placeholder="Jane Doe"
                  autoComplete="name"
                />
                <Field
                  id="contact-email"
                  label="Your Email"
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  error={errors.email}
                  placeholder="jane@example.com"
                  autoComplete="email"
                />
              </div>
              <div className="mt-6">
                <Field
                  id="contact-message"
                  label="Your Message"
                  multiline
                  value={form.message}
                  onChange={update('message')}
                  error={errors.message}
                  placeholder="Tell me about your idea…"
                />
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <button type="submit" className="btn-primary">
                  Send Message
                  <Send size={13} strokeWidth={1.5} />
                </button>
                <a
                  href={
                    form.name.trim() || form.message.trim()
                      ? mailtoHref
                      : `mailto:${PROFILE.email}`
                  } className="text-link justify-center">
                  Or email directly
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </a>
              </div>

              {submitted && (
                <p
                  role="status"
                  className="mt-6 flex items-center gap-3 border border-accent bg-canvas px-5 py-4 text-[13px] leading-6 text-ink"
                >
                  <Check size={15} className="flex-none text-accent-ink" aria-hidden="true" />
                  Your email app should now be open with the message ready to send. If it didn&rsquo;t
                  open, use &ldquo;Or email directly&rdquo; above.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external: boolean;
}) {
  return (
    <li className="border-b border-line-strong">
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex items-center gap-4 py-4"
      >
        <span className="icon-button group-hover:border-ink">{icon}</span>
        <span className="min-w-0">
          <span className="meta block">{label}</span>
          <span className="mt-1 block break-all text-[15px] text-ink transition-colors group-hover:text-accent-ink">
            {value}
          </span>
        </span>
        <ArrowUpRight
          size={15}
          strokeWidth={1.5}
          aria-hidden="true"
          className="ml-auto flex-none text-accent-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      </a>
    </li>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  multiline = false,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="meta">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={5}
          maxLength={MESSAGE_LIMIT}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="field resize-y"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="field"
        />
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
