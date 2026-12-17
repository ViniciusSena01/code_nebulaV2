import { ArrowDownRight, ArrowUpRight, Github, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import { SystemTopology } from '../components/SystemTopology';

export function Hero() {
  const { t } = useApp();
  const prefersReduced = useReducedMotion();

  const initial = prefersReduced ? false : { opacity: 0, y: 14 };
  const animate = { opacity: 1, y: 0 };

  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 blueprint-grid border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Metadata Strip */}
        <motion.div
          initial={initial}
          animate={animate}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="inline-flex items-center gap-2.5 rounded-sm border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-ok)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-ok)]" />
            </span>
            <span>{t(PROFILE.availability)}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{t(PROFILE.location)}</span>
          </div>
        </motion.div>

        {/* Asymmetric 12-column Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={initial}
            animate={animate}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)] font-medium mb-3">
              {t(UI_COPY.hero.role)}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-bold leading-[1.06] text-[var(--text)]">
              {PROFILE.name}
            </h1>
            <p className="mt-4 font-display text-xl sm:text-2xl font-medium leading-[1.3] text-[var(--text)]/90 max-w-2xl">
              {t(UI_COPY.hero.headline)}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] max-w-xl">
              {t(UI_COPY.hero.subheadline)}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#0C0D0F] transition-all duration-150 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                <span>{t(UI_COPY.hero.primaryCta)}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{t(UI_COPY.hero.secondaryCta)}</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_COPY.hero.githubLabel)}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Interactive Technical Schematic */}
          <motion.div
            initial={initial}
            animate={animate}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SystemTopology />
          </motion.div>
        </div>

        {/* Bottom Architectural Spec Strip */}
        <motion.div
          initial={initial}
          animate={animate}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {UI_COPY.hero.metrics.map((metric) => (
            <div key={metric.value} className="flex flex-col gap-1">
              <span className="font-mono text-sm font-semibold text-[var(--text)]">
                {metric.value}
              </span>
              <span className="text-xs text-[var(--text-muted)]">{t(metric.label)}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
