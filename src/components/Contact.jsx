import { useState } from 'react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, Phone, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';

const inputCls =
  'mt-2 w-full rounded-2xl border border-ink/15 bg-surface/80 px-4 py-3 text-ink placeholder:text-muted/70 transition focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/40';

const details = [
  { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: 'Phone', value: siteConfig.phone, href: siteConfig.phoneHref },
  { icon: Github, label: 'GitHub', value: 'Harshithaprabhu-10', href: siteConfig.github, external: true },
  { icon: Linkedin, label: 'LinkedIn', value: 'harshitha-prabhu', href: siteConfig.linkedin, external: true },
];

export default function Contact() {
  // status: idle | sending | success | error | unconfigured
  const [status, setStatus] = useState('idle');

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('company')) return; // honeypot: bots fill this hidden field

    const { serviceId, templateId, publicKey } = siteConfig.emailjs;
    if (!serviceId || !templateId || !publicKey) {
      setStatus('unconfigured');
      return;
    }

    setStatus('sending');
    try {
      const emailjs = (await import('@emailjs/browser')).default;
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.get('name'),
          from_email: data.get('email'),
          reply_to: data.get('email'),
          message: data.get('message'),
        },
        { publicKey }
      );
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <h2 id="contact-title" className="heading max-w-xl">Let&rsquo;s Create Something Meaningful Together.</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            I&rsquo;m always interested in connecting with people, exploring new opportunities, and collaborating on meaningful projects.
          </p>
          <ul className="mt-9 space-y-3">
            {details.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-2xl p-2 transition hover:bg-surface/60"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lavender transition group-hover:bg-ink group-hover:text-onink">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block break-words font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="glass rounded-[2rem] p-7 shadow-soft sm:p-9" noValidate={false}>
            <div>
              <label htmlFor="name" className="font-medium">Name</label>
              <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={inputCls} />
            </div>
            <div className="mt-5">
              <label htmlFor="email" className="font-medium">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputCls} />
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="font-medium">Message</label>
              <textarea id="message" name="message" required rows={5} placeholder="How can I help?" className={`${inputCls} resize-y`} />
            </div>
            {/* Honeypot field, hidden from people */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label>Company<input type="text" name="company" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <button type="submit" disabled={status === 'sending'} className="btn btn-dark mt-7 w-full disabled:opacity-70">
              {status === 'sending' ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>

            <div role="status" aria-live="polite" className="mt-5 min-h-[1.5rem] text-[0.95rem]">
              {status === 'success' && (
                <p className="flex items-start gap-2 text-ink"><CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> Message sent. Thank you, I&rsquo;ll get back to you soon.</p>
              )}
              {status === 'error' && (
                <p className="flex items-start gap-2 text-ink"><AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Your message could not be sent. Please try again, or email <a className="underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</span></p>
              )}
              {status === 'unconfigured' && (
                <p className="flex items-start gap-2 text-ink"><AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>The contact form is not connected yet. Please email <a className="underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> directly.</span></p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
