import { useState } from 'react';
import type { FormEvent } from 'react';
import { Github, Linkedin, Mail, Send, Twitter, CheckCircle2 } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { Reveal } from '@/components/ui/Reveal';
import { GradientOrb } from '@/components/ui/GradientOrb';
import { Button } from '@/components/ui/Button';

const contactLinks = [
  { label: 'Email', value: 'hello@steevenxself.dev', href: 'mailto:hello@steevenxself.dev', icon: Mail },
  { label: 'LinkedIn', value: 'linkedin.com/in/steevenxself', href: 'https://linkedin.com/', icon: Linkedin },
  { label: 'GitHub', value: 'github.com/steevenxself', href: 'https://github.com/', icon: Github },
  { label: 'X (Twitter)', value: '@steevenxself', href: 'https://x.com/', icon: Twitter },
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  usePageMeta('Contact', 'Get in touch to talk about a project, an idea, or a question.');

  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(data: FormData) {
    const next: Record<string, string> = {};
    if (!String(data.get('name') || '').trim()) next.name = 'Enter your name.';
    const email = String(data.get('email') || '').trim();
    if (!email) next.email = 'Enter your email.';
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address.';
    if (!String(data.get('message') || '').trim()) next.message = 'Enter a message.';
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const validation = validate(data);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus('submitting');
    try {
      // ---------------------------------------------------------------
      // Wire this up to a real endpoint before going live, e.g. Formspree,
      // Resend, or your own API route:
      //
      // await fetch('https://formspree.io/f/your-form-id', {
      //   method: 'POST',
      //   headers: { Accept: 'application/json' },
      //   body: data,
      // });
      // ---------------------------------------------------------------
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="relative overflow-hidden pt-40 pb-28 sm:pt-48">
      <GradientOrb className="h-[380px] w-[380px] -top-32 right-0 opacity-[0.1]" />
      <div className="container-page relative">
        <Reveal>
          <span className="eyebrow">Get in touch</span>
          <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl font-semibold text-ink">Let's talk about it.</h1>
          <p className="mt-5 max-w-xl text-lg text-ink-muted leading-relaxed">
            Tell me a bit about what you're working on. I read every message myself and usually reply within a
            couple of days.
          </p>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <Reveal className="lg:col-span-3" delay={0.05}>
            <div className="glass rounded-xl3 p-6 sm:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center text-center py-10">
                  <CheckCircle2 size={40} className="text-signal" />
                  <h2 className="mt-4 text-xl font-semibold text-ink font-display">Message sent</h2>
                  <p className="mt-2 text-ink-muted max-w-sm">
                    Thanks for reaching out — I'll get back to you within a couple of days.
                  </p>
                  <Button variant="secondary" className="mt-6" onClick={() => setStatus('idle')}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Name" name="name" error={errors.name} autoComplete="name" />
                    <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" />
                  </div>
                  <Field label="Subject" name="subject" optional />
                  <Field label="Message" name="message" as="textarea" rows={6} error={errors.message} />

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto"
                    disabled={status === 'submitting'}
                    icon={<Send size={17} />}
                  >
                    {status === 'submitting' ? 'Sending…' : 'Send message'}
                  </Button>

                  {status === 'error' && (
                    <p className="text-sm text-rose-400" role="alert">
                      Something went wrong sending that — try again, or email me directly below.
                    </p>
                  )}
                </form>
              )}
            </div>
          </Reveal>

          {/* Direct links */}
          <Reveal className="lg:col-span-2" delay={0.1}>
            <div className="glass rounded-xl3 p-6 sm:p-8 h-full">
              <h2 className="font-display font-semibold text-ink">Prefer somewhere else?</h2>
              <p className="mt-2 text-sm text-ink-muted">Find me directly on any of these.</p>
              <ul className="mt-6 space-y-3">
                {contactLinks.map(({ label, value, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                      className="flex items-center gap-3 rounded-2xl border border-black/[0.08] bg-black/[0.03] px-4 py-3.5 hover:bg-black/[0.06] hover:border-signal/30 transition-colors duration-300"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-signal/10 text-signal">
                        <Icon size={16} strokeWidth={1.75} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-ink">{label}</span>
                        <span className="block text-xs text-ink-faint truncate">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  as?: 'input' | 'textarea';
  rows?: number;
  error?: string;
  optional?: boolean;
  autoComplete?: string;
}

/** Labeled form field shared by the contact form; shows validation state inline. */
function Field({ label, name, type = 'text', as = 'input', rows, error, optional, autoComplete }: FieldProps) {
  const sharedClasses =
    'w-full rounded-xl bg-black/[0.04] border border-black/[0.1] px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-signal/50 focus:bg-black/[0.06] transition-colors outline-none';

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-ink-muted mb-1.5">
        {label} {optional && <span className="text-ink-faint font-normal">(optional)</span>}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className={sharedClasses}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className={sharedClasses}
        />
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-rose-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
