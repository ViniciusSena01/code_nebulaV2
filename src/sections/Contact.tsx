import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Contact() {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="pt-20 sm:pt-28 pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={UI_COPY.contact.index}
            kicker={t(UI_COPY.contact.kicker)}
            title={t(UI_COPY.contact.title)}
            subtitle={t(UI_COPY.contact.subtitle)}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="surface rounded-md p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                Direct Email
              </span>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[var(--text)] break-all">
                {PROFILE.email}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#0C0D0F] transition-all hover:brightness-110"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.contact.sendEmail)}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" aria-hidden="true" />
                      <span className="text-[var(--status-ok)]">{t(UI_COPY.contact.copied)}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t(UI_COPY.contact.copyEmail)}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l border-[var(--border)] lg:pl-8 space-y-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-sm border border-[var(--border)] bg-[var(--bg)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent)]" />
                  <div>
                    <p className="text-sm font-medium text-[var(--text)]">GitHub</p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      github.com/ViniciusSena01
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-sm border border-[var(--border)] bg-[var(--bg)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent)]" />
                  <div>
                    <p className="text-sm font-medium text-[var(--text)]">LinkedIn</p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      linkedin.com/in/vinicius-sena
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </Reveal>

        <footer className="mt-16 pt-8 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--text-muted)]">
          <span>{t(UI_COPY.contact.footerNote)}</span>
          <span>© 2026 {PROFILE.name}</span>
        </footer>
      </div>
    </section>
  );
}
