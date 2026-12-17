import { useApp } from '../context/AppContext';
import { UI_COPY } from '../data/portfolioData';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  const { t } = useApp();

  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={UI_COPY.about.index}
            kicker={t(UI_COPY.about.kicker)}
            title={t(UI_COPY.about.title)}
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Narrative */}
          <Reveal delay={0.05} className="lg:col-span-7 space-y-5">
            {UI_COPY.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-[1.06rem] leading-[1.8] text-[var(--text-secondary)]"
              >
                {t(paragraph)}
              </p>
            ))}
          </Reveal>

          {/* Engineering Principles Ledger (hairline-separated, non-card) */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="border-t border-[var(--border-strong)] pt-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-6">
                {t(UI_COPY.about.principlesTitle)}
              </h3>
              <div className="divide-y divide-[var(--border)]">
                {UI_COPY.about.principles.map((principle) => (
                  <div key={principle.code} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3 mb-1.5">
                      <span className="font-mono text-xs text-[var(--accent)] font-semibold">
                        {principle.code}
                      </span>
                      <h4 className="font-display text-base font-semibold text-[var(--text)]">
                        {t(principle.title)}
                      </h4>
                    </div>
                    <p className="pl-11 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {t(principle.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
