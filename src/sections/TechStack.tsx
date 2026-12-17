import { useApp } from '../context/AppContext';
import { SKILL_GROUPS, UI_COPY } from '../data/portfolioData';
import type { SkillDepth } from '../types/portfolio';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

function DepthIndicator({ depth, label }: { depth: SkillDepth; label: string }) {
  const filled = depth === 'core' ? 3 : depth === 'practical' ? 2 : 1;

  return (
    <div className="inline-flex items-center gap-2 font-mono text-[11px]">
      <span className="flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={`h-1.5 w-3 rounded-[1px] ${
              dot <= filled ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
            }`}
          />
        ))}
      </span>
      <span className="text-[var(--text-muted)]">{label}</span>
    </div>
  );
}

export function TechStack() {
  const { t } = useApp();

  return (
    <section id="stack" className="py-20 sm:py-28 border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={UI_COPY.stack.index}
            kicker={t(UI_COPY.stack.kicker)}
            title={t(UI_COPY.stack.title)}
            subtitle={t(UI_COPY.stack.subtitle)}
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border)]">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal
              key={group.id}
              delay={idx * 0.05}
              className="border-r border-b border-[var(--border)] bg-[var(--bg-elevated)]/60 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:bg-[var(--bg-elevated)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                  <DepthIndicator depth={group.depth} label={t(group.depthLabel)} />
                </div>

                <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                  {t(group.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t(group.description)}
                </p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const label = typeof item === 'string' ? item : t(item);
                  return (
                    <li
                      key={label}
                      className={`rounded-sm px-2.5 py-1 font-mono text-xs border transition-colors ${
                        group.depth === 'core'
                          ? 'border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)]'
                          : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {label}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
