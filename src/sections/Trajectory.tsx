import { Briefcase, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CERTIFICATIONS, TRAJECTORY, UI_COPY } from '../data/portfolioData';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Trajectory() {
  const { t } = useApp();

  return (
    <section id="trajectory" className="py-20 sm:py-28 border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={UI_COPY.trajectory.index}
            kicker={t(UI_COPY.trajectory.kicker)}
            title={t(UI_COPY.trajectory.title)}
          />
        </Reveal>

        {/* Editorial Timeline */}
        <div className="border-t border-[var(--border-strong)] divide-y divide-[var(--border)]">
          {TRAJECTORY.map((entry, idx) => (
            <Reveal
              key={entry.id}
              delay={idx * 0.06}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              <div className="lg:col-span-4 space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
                  {entry.type === 'work' ? (
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{t(entry.period)}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                  {entry.organization}
                </h3>
                <p className="font-mono text-xs text-[var(--text-muted)]">{t(entry.location)}</p>
              </div>

              <div className="lg:col-span-8">
                <p className="font-display text-lg font-medium text-[var(--text)]">
                  {t(entry.role)}
                </p>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {t(entry.summary)}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {entry.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span
                        className="mt-2 h-1 w-3 shrink-0 bg-[var(--accent)] opacity-80"
                        aria-hidden="true"
                      />
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Verified Certifications Ledger */}
        <Reveal delay={0.1} className="mt-14 pt-10 border-t border-[var(--border)]">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-6">
            {t(UI_COPY.trajectory.certsTitle)}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border)] border border-[var(--border)]">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="bg-[var(--bg-elevated)] p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                    <span>{cert.issuer}</span>
                    <span className="text-[var(--accent)] font-semibold">{cert.hours}</span>
                  </div>
                  <p className="font-display text-sm font-semibold text-[var(--text)] leading-snug">
                    {cert.name}
                  </p>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{t(cert.focus)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
