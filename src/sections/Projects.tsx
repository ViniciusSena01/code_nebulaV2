import { useState } from 'react';
import { ArrowUpRight, ChevronRight, Github, Globe, Layers, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROJECTS, UI_COPY } from '../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectDrawer } from '../components/ProjectDrawer';

type SpotlightTab = 'problem' | 'architecture' | 'decisions';
type FilterValue = 'all' | ProjectCategory;

export function Projects() {
  const { locale, t } = useApp();
  const [activeTab, setActiveTab] = useState<SpotlightTab>('problem');
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const spotlight = PROJECTS[0];
  const productionCase = PROJECTS[1];
  const indexProjects = PROJECTS.slice(2).filter(
    (p) => filter === 'all' || p.category === filter
  );

  const filterOptions: { key: FilterValue; label: string }[] = [
    { key: 'all', label: t(UI_COPY.projects.filters.all) },
    { key: 'backend', label: t(UI_COPY.projects.filters.backend) },
    { key: 'fullstack', label: t(UI_COPY.projects.filters.fullstack) },
  ];

  return (
    <section id="projects" className="py-20 sm:py-28 border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={UI_COPY.projects.index}
            kicker={t(UI_COPY.projects.kicker)}
            title={t(UI_COPY.projects.title)}
            subtitle={t(UI_COPY.projects.subtitle)}
          />
        </Reveal>

        {/* 1. SPOTLIGHT CASE — Editorial Architectural Dossier */}
        <Reveal>
          <article className="surface rounded-md overflow-hidden">
            <div className="border-b border-[var(--border)] bg-[var(--bg-subtle)]/50 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-[var(--accent)] font-semibold">{spotlight.index}</span>
                <span className="text-[var(--text-secondary)] tracking-wider uppercase">
                  {t(UI_COPY.projects.spotlightBadge)}
                </span>
              </div>
              <span className="rounded-sm border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent)]">
                {t(spotlight.stageLabel)}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:border-r border-[var(--border)] flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-[var(--text)]">
                    {t(spotlight.title)}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {t(spotlight.summary)}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {spotlight.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-2.5">
                  {spotlight.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t(link.label)}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(spotlight)}
                    className="inline-flex items-center gap-1.5 rounded-sm px-3 py-2 font-mono text-xs text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
                  >
                    <span>{t(UI_COPY.projects.inspectCta)}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Interactive Tabs Column */}
              <div className="lg:col-span-6 p-6 sm:p-8 bg-[var(--bg)]/50 flex flex-col">
                <div
                  role="tablist"
                  aria-label="Spotlight details"
                  className="flex flex-wrap gap-1 border-b border-[var(--border)] pb-3 mb-5"
                >
                  {(['problem', 'architecture', 'decisions'] as SpotlightTab[]).map((tabKey) => {
                    const isActive = activeTab === tabKey;
                    return (
                      <button
                        key={tabKey}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tabKey)}
                        className={`rounded-sm px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text)] border border-transparent'
                        }`}
                      >
                        {t(UI_COPY.projects.tabs[tabKey])}
                      </button>
                    );
                  })}
                </div>

                {activeTab === 'problem' && (
                  <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <p>{t(spotlight.problem)}</p>
                    <p className="border-l-2 border-[var(--accent)] pl-4 text-[var(--text)]">
                      {t(spotlight.contribution)}
                    </p>
                  </div>
                )}

                {activeTab === 'architecture' && (
                  <div className="space-y-4">
                    <div className="rounded-sm border border-[var(--border)] bg-[var(--bg-elevated)] p-4 font-mono text-[11px] space-y-2.5 text-[var(--text-secondary)]">
                      <div className="flex items-center justify-between text-[var(--text)]">
                        <span>ms-orquestrador-fluxos :8091</span>
                        <span className="text-[var(--accent)]">OpenFeign</span>
                      </div>
                      <div className="pl-3 border-l border-[var(--border-strong)] space-y-1.5 text-[var(--text-muted)]">
                        <div>├─ OrgaoGestorClient / RedeClient / EstacaoClient</div>
                        <div>├─ AuditoriaClient → POST /api/v1/auditoria</div>
                        <div className="text-[var(--status-ok)]">
                          └─ Fallback Local → H2 (execucoes_fluxos)
                        </div>
                      </div>
                      <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-[var(--text)]">
                        <span>ms-health-monitor :8090</span>
                        <span className="text-[var(--accent)]">Eureka DiscoveryClient</span>
                      </div>
                      <div className="pl-3 border-l border-[var(--border-strong)] space-y-1.5 text-[var(--text-muted)]">
                        <div>├─ GET /api/health/status → JVM Heap &amp; Uptime</div>
                        <div>└─ GET /api/health/servicos → Active Probes + H2</div>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {spotlight.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                          <span className="text-[var(--accent)] font-mono">→</span>
                          <span>{t(feat)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === 'decisions' && (
                  <div className="space-y-3">
                    {spotlight.decisions?.map((decision, i) => (
                      <div
                        key={i}
                        className="rounded-sm border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5"
                      >
                        <p className="font-mono text-xs font-semibold text-[var(--text)]">
                          {t(decision.choice)}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {t(decision.rationale)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        </Reveal>

        {/* 2. PRODUCTION HIGHLIGHT — Distinct Horizontal Editorial Banner (TEApoia) */}
        <Reveal delay={0.08} className="mt-8">
          <article className="surface rounded-md p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-3 font-mono text-xs">
                <span className="text-[var(--accent)] font-semibold">{productionCase.index}</span>
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--status-ok-soft)] px-2.5 py-0.5 text-[11px] text-[var(--status-ok)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-ok)]" aria-hidden="true" />
                  {t(productionCase.stageLabel)}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[var(--text)]">
                {t(productionCase.title)}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {t(productionCase.summary)}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {productionCase.stack.slice(0, 7).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l border-[var(--border)] lg:pl-8 flex flex-col gap-4">
              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex items-center gap-2 text-[var(--text)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--status-ok)] shrink-0" aria-hidden="true" />
                  <span>
                    {locale === 'pt'
                      ? '15/15 testes automatizados aprovados'
                      : '15/15 automated tests passing'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <Layers className="h-4 w-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                  <span>
                    {locale === 'pt'
                      ? 'Local-First (IndexedDB) + LGPD Art. 18'
                      : 'Local-First (IndexedDB) + LGPD Art. 18'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {productionCase.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-2 font-mono text-xs transition-colors ${
                      link.kind === 'live'
                        ? 'bg-[var(--accent)] text-[#0C0D0F] font-semibold hover:brightness-110'
                        : 'border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {link.kind === 'live' ? (
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{t(link.label)}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(productionCase)}
                className="self-start inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline cursor-pointer"
              >
                <span>{t(UI_COPY.projects.inspectCta)}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        </Reveal>

        {/* 3. ENGINEERING INDEX — Editorial Hairline Rows (Projects 03–06) */}
        <Reveal delay={0.12} className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              {locale === 'pt' ? 'Índice de Sistemas & Cases' : 'Systems & Cases Index'}
            </h3>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
              {filterOptions.map((opt) => {
                const active = filter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setFilter(opt.key)}
                    className={`rounded-sm px-3 py-1 font-mono text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]'
                        : 'border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[var(--border-strong)] divide-y divide-[var(--border)]">
            {indexProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group py-6 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors duration-150 hover:bg-[var(--bg-elevated)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="md:col-span-1 font-mono text-xs text-[var(--accent)] font-semibold">
                  {project.index}
                </div>

                <div className="md:col-span-5">
                  <h4 className="font-display text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                    {t(project.title)}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                    {t(project.subtitle)}
                  </p>
                </div>

                <div className="md:col-span-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="md:col-span-2 flex items-center md:justify-end gap-3">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {t(project.stageLabel).split('·')[0].trim()}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-[var(--border)] text-[var(--text-secondary)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
