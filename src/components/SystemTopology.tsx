import { useState } from 'react';
import { useApp } from '../context/AppContext';

interface NodeSpec {
  id: string;
  label: string;
  sublabel: string;
  port: string;
  protocol: string;
  detail: { pt: string; en: string };
}

const NODES: NodeSpec[] = [
  {
    id: 'gateway',
    label: 'API REST / JWT',
    sublabel: 'Spring Security 6 · RBAC',
    port: ':8080',
    protocol: 'HTTPS / Bearer',
    detail: {
      pt: 'Autenticação stateless JWT + BCrypt, validação estrita de contratos (Bean Validation / Zod) e proteção Anti-IDOR.',
      en: 'Stateless JWT + BCrypt auth, strict contract validation (Bean Validation / Zod), and Anti-IDOR ownership guards.',
    },
  },
  {
    id: 'orchestrator',
    label: 'ms-orquestrador',
    sublabel: 'OpenFeign · Fallback',
    port: ':8091',
    protocol: 'REST / Circuit',
    detail: {
      pt: 'Composição declarativa entre domínios com degradação graciosa: preserva respostas saudáveis quando um serviço downstream falha.',
      en: 'Declarative cross-domain composition with graceful degradation: preserves healthy payloads when a downstream service fails.',
    },
  },
  {
    id: 'health',
    label: 'ms-health-monitor',
    sublabel: 'Eureka · JVM Telemetry',
    port: ':8090',
    protocol: 'DiscoveryClient',
    detail: {
      pt: 'Observabilidade de runtime da JVM (uptime, heap), inspeção dinâmica de instâncias no Eureka e histórico persistido.',
      en: 'JVM runtime observability (uptime, heap), dynamic Eureka instance inspection, and persisted health history.',
    },
  },
  {
    id: 'postgres',
    label: 'PostgreSQL 17',
    sublabel: 'RLS · PL/pgSQL · ACID',
    port: ':5432',
    protocol: 'TCP / SQL',
    detail: {
      pt: 'Isolamento multi-tenant via Row Level Security, constraints de unicidade contra race conditions e rotinas pg_cron.',
      en: 'Multi-tenant isolation via Row Level Security, uniqueness constraints against race conditions, and pg_cron routines.',
    },
  },
];

export function SystemTopology() {
  const { locale, t } = useApp();
  const [selectedId, setSelectedId] = useState<string>('orchestrator');

  const activeNode = NODES.find((n) => n.id === selectedId) ?? NODES[1];

  return (
    <div className="surface rounded-md p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--status-ok)]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
            {locale === 'pt' ? 'Esquemático de Arquitetura' : 'Architecture Schematic'}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          {locale === 'pt' ? 'clique para inspecionar' : 'click to inspect'}
        </span>
      </div>

      {/* Interactive Architectural Blueprint */}
      <div className="relative">
        <svg
          viewBox="0 0 420 218"
          className="w-full h-auto select-none"
          role="img"
          aria-label={
            locale === 'pt'
              ? 'Diagrama interativo de arquitetura back-end com API Gateway, Orquestrador, Health Monitor e PostgreSQL'
              : 'Interactive back-end architecture diagram with API Gateway, Orchestrator, Health Monitor, and PostgreSQL'
          }
        >
          {/* Connection lines */}
          <path
            d="M 105 56 L 105 104 L 210 104"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <path
            d="M 210 56 L 210 144"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          <path
            d="M 315 56 L 315 104 L 210 104"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <circle cx="210" cy="104" r="3" fill="var(--accent)" />

          {/* Top Row: Gateway (left), Orchestrator (center), Health (right) */}
          {[
            { node: NODES[0], x: 10, y: 12, w: 124, h: 48 },
            { node: NODES[1], x: 148, y: 12, w: 124, h: 48 },
            { node: NODES[2], x: 286, y: 12, w: 124, h: 48 },
            { node: NODES[3], x: 112, y: 146, w: 196, h: 56 },
          ].map(({ node, x, y, w, h }) => {
            const isSelected = selectedId === node.id;
            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="4"
                  fill={isSelected ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                  stroke={isSelected ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={isSelected ? '1.5' : '1'}
                />
                <text
                  x={x + 10}
                  y={y + 20}
                  fill="var(--text)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {node.label}
                </text>
                <text
                  x={x + 10}
                  y={y + 36}
                  fill={isSelected ? 'var(--accent)' : 'var(--text-muted)'}
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sublabel}
                </text>
                {node.id === 'postgres' && (
                  <text
                    x={x + w - 10}
                    y={y + 20}
                    textAnchor="end"
                    fill="var(--status-ok)"
                    fontSize="8.8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.port}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Monospace Inspector Readout */}
      <div className="mt-4 rounded-sm border border-[var(--border)] bg-[var(--bg)] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] mb-1.5">
          <span className="text-[var(--accent)] font-semibold">
            {activeNode.label} <span className="text-[var(--text-muted)]">{activeNode.port}</span>
          </span>
          <span className="rounded-sm bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--text-secondary)]">
            {activeNode.protocol}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{t(activeNode.detail)}</p>
      </div>
    </div>
  );
}
