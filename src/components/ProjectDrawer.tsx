import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Globe, Lock, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_COPY } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const { t } = useApp();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ boxShadow: 'var(--shadow-drawer)' }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-[var(--bg-elevated)] border-l border-[var(--border-strong)] overflow-y-auto"
          >
            {/* Sticky Drawer Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-elevated)]/95 backdrop-blur-sm px-6 py-4">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-[var(--accent)] font-semibold">{project.index}</span>
                <span className="text-[var(--text-muted)]">/</span>
                <span className="rounded-sm border border-[var(--border-strong)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                  {t(project.stageLabel)}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t(UI_COPY.projects.drawer.close)}
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <h3
                  id="drawer-project-title"
                  className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-[var(--text)]"
                >
                  {t(project.title)}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
                  {t(project.subtitle)}
                </p>

                {/* Action Links */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-sm px-3.5 py-2 text-xs font-mono font-medium transition-colors ${
                        link.kind === 'live'
                          ? 'bg-[var(--accent)] text-[#0C0D0F] hover:brightness-110'
                          : 'border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {link.kind === 'github' ? (
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{t(link.label)}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                  {project.visibilityNote && (
                    <div className="inline-flex items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px] text-[var(--text-muted)]">
                      <Lock className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                      <span>{t(project.visibilityNote)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Problem */}
              <div className="border-t border-[var(--border)] pt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] mb-2.5">
                  {t(UI_COPY.projects.drawer.problem)}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t(project.problem)}
                </p>
              </div>

              {/* Contribution */}
              <div className="border-t border-[var(--border)] pt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-2.5">
                  {t(UI_COPY.projects.drawer.contribution)}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t(project.contribution)}
                </p>
              </div>

              {/* Challenges */}
              <div className="border-t border-[var(--border)] pt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-3">
                  {t(UI_COPY.projects.drawer.challenges)}
                </h4>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>{t(challenge)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Features */}
              <div className="border-t border-[var(--border)] pt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-3">
                  {t(UI_COPY.projects.drawer.features)}
                </h4>
                <ul className="space-y-2.5">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span className="font-mono text-xs text-[var(--status-ok)] mt-0.5">→</span>
                      <span>{t(feat)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Decisions if present */}
              {project.decisions && project.decisions.length > 0 && (
                <div className="border-t border-[var(--border)] pt-6">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-3">
                    {t(UI_COPY.projects.drawer.decisions)}
                  </h4>
                  <div className="space-y-3">
                    {project.decisions.map((decision, i) => (
                      <div key={i} className="rounded-sm border border-[var(--border)] bg-[var(--bg)] p-4">
                        <p className="font-mono text-xs font-semibold text-[var(--text)] mb-1">
                          {t(decision.choice)}
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                          {t(decision.rationale)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div className="border-t border-[var(--border)] pt-6 pb-4">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-3">
                  {t(UI_COPY.projects.drawer.stack)}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
