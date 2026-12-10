import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection({ t }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] from ${formData.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!web3FormsKey) {
      openMailtoFallback();
      setStatus({ type: 'success', message: t.contact.mailtoOpened });
      return;
    }

    setStatus({ type: 'sending', message: '' });
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `Portfolio Contact from ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus({ type: 'success', message: t.contact.sentSuccess });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setStatus({ type: 'error', message: t.contact.errorMsg });
      openMailtoFallback();
    }
  };

  const socialLinks = [
    {
      label: 'GitHub',
      handle: '@naurafitriaramadhanii',
      href: PROFILE.socials.github,
      icon: Github,
      badgeColor: 'bg-slate-900 text-white dark:bg-slate-700',
    },
    {
      label: 'LinkedIn',
      handle: 'Naura Fitria Ramadhani',
      href: PROFILE.socials.linkedin,
      icon: Linkedin,
      badgeColor: 'bg-blue-600 text-white',
    },
    {
      label: 'Instagram',
      handle: '@nnauraftrm',
      href: PROFILE.socials.instagram,
      icon: Instagram,
      badgeColor: 'bg-sticker-pink text-white',
    },
  ];

  return (
    <section id="contact" className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="relative rounded-3xl border-2 border-slate-900 bg-graph-paper p-6 shadow-paper sm:p-10 dark:border-slate-500">
          {/* Top Yellow Tape / Sticker */}
          <div className="mx-auto -mt-9 mb-6 w-fit -rotate-1 rounded border-2 border-slate-900 bg-sticker-yellow px-4 py-1 text-center font-mono text-xs font-bold text-slate-900 shadow-stickerSm">
            POSTCARD
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Left: Direct Channels */}
            <div className="flex flex-col justify-between md:col-span-5">
              <div>
                <h2 className="section-pixel-shadow font-bitmap text-4xl font-normal tracking-wider text-blue-700 sm:text-5xl dark:text-sky-200">
                  {t.contact.sectionTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-sticker-pink">
                  ▸ {t.contact.directHeading}
                </p>

                {/* Email Copy Card */}
                <div className="flex flex-col gap-2 rounded-xl border-2 border-slate-900 bg-white p-3 shadow-stickerSm sm:flex-row sm:items-center sm:justify-between dark:border-slate-600 dark:bg-slate-800">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                      <Mail className="h-4 w-4" />
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="break-all font-mono text-[11px] font-semibold text-slate-800 hover:underline dark:text-slate-100"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center justify-center gap-1 self-end rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700 hover:bg-slate-100 sm:self-auto dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? t.contact.copiedEmail : t.contact.copyEmail}</span>
                  </button>
                </div>

                {/* Social Links */}
                <div className="space-y-2.5">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border-2 border-slate-900 bg-white p-2.5 shadow-stickerSm transition hover:-translate-y-0.5 dark:border-slate-600 dark:bg-slate-800"
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-lg ${item.badgeColor}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs font-bold text-slate-900 dark:text-white">
                            {item.label}
                          </p>
                          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {item.handle}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Message Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border-2 border-slate-900 bg-white/90 p-5 shadow-stickerSm md:col-span-7 dark:border-slate-600 dark:bg-slate-900/75"
            >
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full rounded-xl border-2 border-slate-300 bg-paper px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full rounded-xl border-2 border-slate-300 bg-paper px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full resize-y rounded-xl border-2 border-slate-300 bg-paper px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-sky-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.type === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-900 bg-sticker-pink px-5 py-3 text-sm font-bold text-white shadow-sticker transition hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status.type === 'sending' ? t.contact.sendingBtn : t.contact.sendBtn}
                  </span>
                </button>

                {status.message && (
                  <p
                    className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                      status.type === 'error'
                        ? 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
                        : 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
