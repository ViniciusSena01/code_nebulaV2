import type {
  CertificationItem,
  LocalizedText,
  ProjectItem,
  SkillGroup,
  TrajectoryEntry,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Vinícius Sena',
  monogram: 'VS',
  location: {
    pt: 'Salvador, BA · Brasil',
    en: 'Salvador, BA · Brazil',
  },
  email: 'vinipitta01@gmail.com',
  github: 'https://github.com/ViniciusSena01',
  linkedin: 'https://www.linkedin.com/in/vinicius-sena',
  availability: {
    pt: 'Disponível para oportunidades Back-end / Software Engineering',
    en: 'Open to Back-end / Software Engineering roles',
  },
};

export const UI_COPY = {
  nav: {
    about: { pt: 'Sobre', en: 'About' },
    stack: { pt: 'Stack', en: 'Stack' },
    projects: { pt: 'Projetos', en: 'Projects' },
    trajectory: { pt: 'Trajetória', en: 'Trajectory' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  hero: {
    role: {
      pt: 'SOFTWARE ENGINEER · BACK-END & ARQUITETURA',
      en: 'SOFTWARE ENGINEER · BACK-END & ARCHITECTURE',
    },
    headline: {
      pt: 'Construo back-ends resilientes, APIs bem modeladas e sistemas prontos para produção.',
      en: 'I build resilient back-ends, well-modeled APIs, and production-ready systems.',
    },
    subheadline: {
      pt: 'Desenvolvedor Back-end com foco em Java, ecossistema Spring, Node.js/TypeScript e PostgreSQL. Experiência prática em microsserviços, segurança de dados, controle de concorrência e arquiteturas SaaS multi-tenant.',
      en: 'Back-end developer focused on Java, the Spring ecosystem, Node.js/TypeScript, and PostgreSQL. Hands-on experience with microservices, data security, concurrency control, and multi-tenant SaaS architectures.',
    },
    primaryCta: { pt: 'Explorar projetos', en: 'Explore projects' },
    secondaryCta: { pt: 'Entrar em contato', en: 'Get in touch' },
    githubLabel: { pt: 'GitHub', en: 'GitHub' },
    metrics: [
      {
        value: 'Java 17/21',
        label: { pt: 'Spring Boot, Cloud & Security', en: 'Spring Boot, Cloud & Security' },
      },
      {
        value: 'PostgreSQL',
        label: { pt: 'RLS, PL/pgSQL & Concorrência', en: 'RLS, PL/pgSQL & Concurrency' },
      },
      {
        value: 'ADS · UCSal',
        label: { pt: 'Conclusão Dez/2026', en: 'Graduating Dec/2026' },
      },
    ],
  },
  about: {
    index: '01',
    kicker: { pt: 'ENGENHARIA & PROPÓSITO', en: 'ENGINEERING & CRAFT' },
    title: {
      pt: 'Código organizado para pessoas, arquitetura confiável sob carga.',
      en: 'Code organized for people, architecture dependable under load.',
    },
    paragraphs: [
      {
        pt: 'Sou graduando em Análise e Desenvolvimento de Sistemas pela Universidade Católica do Salvador (UCSal) e direcionei minha formação para aquilo que sustenta o software de verdade: modelagem de domínio, contratos de API consistentes, integridade transacional e observabilidade.',
        en: 'I am completing my degree in Systems Analysis and Development at Universidade Católica do Salvador (UCSal), focusing my craft on what truly sustains software: domain modeling, clean API contracts, transactional integrity, and observability.',
      },
      {
        pt: 'Atuo na construção de sistemas B2B e SaaS na Compile Five e passei pelo ciclo de entrega do MVP multi-tenant da AVIV Tec — onde lidei diretamente com isolamento de dados entre clientes (Row Level Security), correção de race conditions e automação com agentes de IA.',
        en: 'I build B2B and SaaS systems at Compile Five and contributed to delivering the multi-tenant MVP at AVIV Tec — working directly on tenant data isolation (Row Level Security), race condition fixes, and AI agent orchestration.',
      },
      {
        pt: 'Gosto de entender o porquê de cada escolha técnica: por que isolar bancos por serviço, como evitar falhas em cascata com fallback gracioso, como validar dados sem abrir brechas de IDOR e quando simplificar em vez de super-engenharia.',
        en: 'I care about the "why" behind each technical choice: isolating databases per service, preventing cascading failures with graceful fallbacks, enforcing authorization against IDOR, and knowing when simplicity beats over-engineering.',
      },
    ],
    principlesTitle: { pt: 'Princípios que guiam meu código', en: 'Principles behind my code' },
    principles: [
      {
        code: 'P-01',
        title: { pt: 'Integridade antes de velocidade', en: 'Integrity before raw speed' },
        detail: {
          pt: 'Constraints no banco, transações idempotentes e validação explícita evitam bugs silenciosos em produção.',
          en: 'Database constraints, idempotent transactions, and strict validation prevent silent production bugs.',
        },
      },
      {
        code: 'P-02',
        title: { pt: 'Segurança por padrão', en: 'Security by default' },
        detail: {
          pt: 'Isolamento de dados (RLS/Anti-IDOR), RBAC granular, logs sanitizados e conformidade LGPD pensados desde o schema.',
          en: 'Data isolation (RLS/Anti-IDOR), granular RBAC, sanitized logs, and privacy compliance designed from the schema up.',
        },
      },
      {
        code: 'P-03',
        title: { pt: 'Falha prevista, degradação graciosa', en: 'Expected failures, graceful degradation' },
        detail: {
          pt: 'Serviços externos caem. Projetos distribuídos precisam de fallback, auditoria e observabilidade clara.',
          en: 'Downstream services fail. Distributed systems require fallbacks, audit trails, and clear observability.',
        },
      },
    ],
  },
  stack: {
    index: '02',
    kicker: { pt: 'PROFUNDIDADE TÉCNICA', en: 'TECHNICAL DEPTH' },
    title: {
      pt: 'Ferramentas organizadas por contexto — e nível real de domínio.',
      en: 'Tools grouped by context — with honest depth levels.',
    },
    subtitle: {
      pt: 'Nem toda tecnologia ocupa o mesmo espaço na minha rotina. Separo abaixo o que uso com segurança diariamente do que aplico em projetos específicos e infraestrutura.',
      en: 'Not every technology carries the same weight in my daily work. Below I separate daily core tools from project-specific stacks and supporting infrastructure.',
    },
  },
  projects: {
    index: '03',
    kicker: { pt: 'PROJETOS EM DESTAQUE', en: 'FEATURED WORK' },
    title: {
      pt: 'Sistemas reais, problemas de engenharia e trade-offs explícitos.',
      en: 'Real systems, engineering problems, and explicit trade-offs.',
    },
    subtitle: {
      pt: 'Cada projeto abaixo documenta o contexto, minha contribuição concreta, os desafios técnicos enfrentados e o estágio real de entrega.',
      en: 'Each project below documents the real problem, my concrete contribution, technical challenges faced, and actual delivery stage.',
    },
    spotlightBadge: { pt: 'CASE PRINCIPAL · ARQUITETURA DISTRIBUÍDA', en: 'SPOTLIGHT CASE · DISTRIBUTED ARCHITECTURE' },
    tabs: {
      problem: { pt: 'Problema & Solução', en: 'Problem & Solution' },
      architecture: { pt: 'Arquitetura & Fluxo', en: 'Architecture & Flow' },
      decisions: { pt: 'Decisões & Trade-offs', en: 'Decisions & Trade-offs' },
    },
    filters: {
      all: { pt: 'Todos', en: 'All' },
      microservices: { pt: 'Microsserviços', en: 'Microservices' },
      backend: { pt: 'Back-end & APIs', en: 'Back-end & APIs' },
      fullstack: { pt: 'SaaS & PWA', en: 'SaaS & PWA' },
    },
    inspectCta: { pt: 'Ver arquitetura completa', en: 'Inspect full architecture' },
    drawer: {
      problem: { pt: 'Problema resolvido', en: 'Problem solved' },
      contribution: { pt: 'Minha contribuição', en: 'My contribution' },
      challenges: { pt: 'Principais desafios técnicos', en: 'Key technical challenges' },
      features: { pt: 'Funcionalidades relevantes', en: 'Notable capabilities' },
      decisions: { pt: 'Decisões arquiteturais', en: 'Architectural decisions' },
      stack: { pt: 'Tecnologias utilizadas', en: 'Technologies used' },
      close: { pt: 'Fechar dossiê', en: 'Close dossier' },
    },
  },
  trajectory: {
    index: '04',
    kicker: { pt: 'FORMAÇÃO & TRAJETÓRIA', en: 'EDUCATION & TRAJECTORY' },
    title: {
      pt: 'Evolução prática entre engenharia acadêmica e entregas comerciais.',
      en: 'Practical growth across academic foundations and commercial deliveries.',
    },
    certsTitle: { pt: 'Formações & Certificações Verificadas', en: 'Verified Training & Certifications' },
  },
  contact: {
    index: '05',
    kicker: { pt: 'PRÓXIMO PASSO', en: 'NEXT STEP' },
    title: {
      pt: 'Vamos conversar sobre engenharia de software.',
      en: "Let's talk about software engineering.",
    },
    subtitle: {
      pt: 'Aberto a oportunidades como Desenvolvedor Back-end Júnior / Software Engineer, conversas técnicas sobre arquitetura Java, Node.js, bancos de dados ou colaboração em produtos reais.',
      en: 'Open to Junior Back-end / Software Engineer roles, technical conversations around Java, Node.js, database architecture, or collaborating on real products.',
    },
    copyEmail: { pt: 'Copiar e-mail', en: 'Copy email' },
    copied: { pt: 'E-mail copiado!', en: 'Email copied!' },
    sendEmail: { pt: 'Enviar e-mail', en: 'Send email' },
    footerNote: {
      pt: 'Desenvolvido por Vinícius Sena · React, TypeScript & Tailwind CSS.',
      en: 'Built by Vinícius Sena · React, TypeScript & Tailwind CSS.',
    },
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend-core',
    title: { pt: 'Linguagens & Back-end Principal', en: 'Core Languages & Back-end' },
    depth: 'core',
    depthLabel: { pt: 'Foco principal', en: 'Core focus' },
    description: {
      pt: 'Base principal para construção de APIs RESTful, regras de negócio orientadas a objetos e microsserviços.',
      en: 'Primary stack for RESTful APIs, object-oriented business rules, and microservices.',
    },
    items: [
      'Java 17 / 21',
      'Spring Boot',
      'Spring Cloud (Eureka, OpenFeign)',
      'Spring Security (JWT & BCrypt)',
      'Spring Data JPA / Hibernate',
      'Jakarta Bean Validation',
      'APIs RESTful & OpenAPI 3',
      'Virtual Threads',
    ],
  },
  {
    id: 'databases',
    title: { pt: 'Bancos de Dados & Integridade', en: 'Databases & Data Integrity' },
    depth: 'core',
    depthLabel: { pt: 'Foco principal', en: 'Core focus' },
    description: {
      pt: 'Modelagem relacional, consultas analíticas, segurança no nível de linha e controle transacional.',
      en: 'Relational modeling, analytical queries, row-level security, and transactional concurrency.',
    },
    items: [
      'PostgreSQL 16 / 17',
      { pt: 'SQL Avançado', en: 'Advanced SQL' },
      'PL/pgSQL & Procedures',
      'Row Level Security (RLS)',
      'pg_cron & Vault',
      'Supabase',
      'MySQL',
      'H2 Database',
    ],
  },
  {
    id: 'node-python',
    title: { pt: 'Ecossistema TypeScript, Node & Python', en: 'TypeScript, Node & Python' },
    depth: 'practical',
    depthLabel: { pt: 'Uso prático em projetos', en: 'Project experience' },
    description: {
      pt: 'Aplicado em plataformas SaaS colaborativas, PWA Local-First, automações e orquestração de agentes de IA.',
      en: 'Applied in collaborative SaaS apps, Local-First PWAs, automations, and AI agent orchestration.',
    },
    items: [
      'Node.js 22',
      'TypeScript',
      'NestJS',
      'Express',
      'Prisma ORM & Zod',
      'Python & Pydantic',
      'React & IndexedDB',
      { pt: 'Webhooks & Integrações', en: 'Webhooks & Integrations' },
    ],
  },
  {
    id: 'infra-practices',
    title: { pt: 'Infraestrutura, Qualidade & Práticas', en: 'Infrastructure, Quality & Practices' },
    depth: 'foundations',
    depthLabel: { pt: 'Fundamentos & rotina', en: 'Foundations & workflow' },
    description: {
      pt: 'Ferramentas de versionamento, conteinerização, testes automatizados e práticas ágeis.',
      en: 'Version control, containerization, automated testing, and agile engineering practices.',
    },
    items: [
      'Git, GitHub & Git Flow',
      'Docker & Docker Compose',
      'Maven',
      'JUnit & Mockito',
      { pt: 'SLF4J / Auditoria', en: 'SLF4J / Audit Logs' },
      { pt: 'Linux & Redes', en: 'Linux & Networking' },
      { pt: 'AWS & Azure AI (Fundamentos)', en: 'AWS & Azure AI (Foundations)' },
      'Scrum & Code Review',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'microservices-clima',
    index: '01',
    featured: true,
    title: {
      pt: 'Microsserviços Climáticos — Observabilidade & Orquestração',
      en: 'Climate Microservices — Observability & Orchestration',
    },
    subtitle: {
      pt: 'Decomposição de monolito para arquitetura distribuída com Spring Cloud',
      en: 'Monolith decomposition into a distributed Spring Cloud architecture',
    },
    summary: {
      pt: 'Dois microsserviços transversais (ms-health-monitor e ms-orquestrador-fluxos) projetados para observabilidade da JVM, descoberta dinâmica via Eureka e composição resiliente de APIs via OpenFeign com degradação graciosa.',
      en: 'Two cross-cutting microservices (ms-health-monitor and ms-orquestrador-fluxos) designed for JVM observability, Eureka service discovery, and resilient API composition via OpenFeign with graceful degradation.',
    },
    stage: 'completed',
    stageLabel: { pt: 'Concluído · Arquitetura', en: 'Completed · Architecture' },
    category: 'microservices',
    year: '2026',
    stack: [
      'Java 17',
      'Spring Boot 4',
      'Spring Cloud',
      'Eureka',
      'OpenFeign',
      'Spring Data JPA',
      'H2',
      'SLF4J',
      'Maven',
    ],
    problem: {
      pt: 'No monolito original de monitoramento climático, o healthcheck era um JSON estático sem telemetria real nem visibilidade da topologia de serviços, enquanto chamadas compostas entre Órgãos Gestores, Redes, Estações e Auditoria geravam forte acoplamento e risco de falhas em cascata.',
      en: 'In the legacy climate monitoring monolith, healthchecks returned static JSON without runtime telemetry or service topology visibility, while composite calls across Managing Agencies, Networks, Stations, and Audit services created tight coupling and cascading failure risks.',
    },
    contribution: {
      pt: 'Projetei e implementei integralmente os serviços ms-health-monitor (porta 8090) e ms-orquestrador-fluxos (porta 8091), definindo o padrão Database per Service, retrocompatibilidade de contrato REST, clientes Feign declarativos e fallbacks com registro de contingência.',
      en: 'Designed and built ms-health-monitor (port 8090) and ms-orquestrador-fluxos (port 8091) end-to-end, applying Database per Service, backwards-compatible REST contracts, declarative Feign clients, and fallback persistence.',
    },
    challenges: [
      {
        pt: 'Preservar o contrato legado GET /api/health sem breaking changes enquanto introduzia persistência de histórico e telemetria real da JVM (uptime e heap via ManagementFactory).',
        en: 'Preserving the legacy GET /api/health contract without breaking changes while introducing history persistence and real JVM telemetry (uptime and heap via ManagementFactory).',
      },
      {
        pt: 'Evitar que a indisponibilidade de um serviço downstream ou do ms-auditoria derrubasse a resposta inteira do orquestrador, implementando fallback individual e status explícito de contingência.',
        en: 'Preventing downstream or audit service downtime from crashing the orchestrator response by implementing per-client fallbacks and explicit contingency status tracking.',
      },
      {
        pt: 'Externalizar hosts e portas via variáveis de ambiente (12-Factor App) para execução local ou em containers sem rebuild.',
        en: 'Externalizing hosts and ports via environment variables (12-Factor App) to run locally or inside containers without rebuilds.',
      },
    ],
    features: [
      {
        pt: 'Inspeção ativa de topologia via DiscoveryClient (Eureka) e active probes via OpenFeign.',
        en: 'Active topology inspection via DiscoveryClient (Eureka) and OpenFeign active probes.',
      },
      {
        pt: 'Composição de APIs (/api/orquestrador/ecossistema) agregando 4 serviços declarativos.',
        en: 'API composition (/api/orquestrador/ecossistema) aggregating 4 declarative downstream clients.',
      },
      {
        pt: 'Auditoria distribuída com fallback local sinalizando REGISTRADO_NO_MS_AUDITORIA ou SALVO_LOCALMENTE_AUDITORIA_OFFLINE.',
        en: 'Distributed audit trail with local fallback flagging synced vs. offline-buffered executions.',
      },
    ],
    decisions: [
      {
        choice: { pt: 'Database per Service (H2 isolado por serviço)', en: 'Database per Service (isolated H2 per service)' },
        rationale: {
          pt: 'Elimina acoplamento de schema no ecossistema distribuído; evolução mapeada para PostgreSQL/TimescaleDB com Flyway em produção.',
          en: 'Eliminates shared-schema coupling; production path mapped to dedicated PostgreSQL/TimescaleDB with Flyway migrations.',
        },
      },
      {
        choice: { pt: 'Fallback Gracioso na camada de serviço', en: 'Service-layer Graceful Fallback' },
        rationale: {
          pt: 'Preserva dados dos serviços saudáveis durante falhas parciais; evolução planejada para Resilience4j (@CircuitBreaker e @Retry).',
          en: 'Preserves healthy downstream payloads during partial outages; planned evolution to Resilience4j (@CircuitBreaker & @Retry).',
        },
      },
      {
        choice: { pt: 'OpenFeign + Evolução para Mensageria', en: 'OpenFeign + Async Messaging Roadmap' },
        rationale: {
          pt: 'Entrega tipagem limpa e alinhamento imediato ao ecossistema REST; eventos de auditoria mapeados para RabbitMQ/Kafka + Outbox Pattern em alta escala.',
          en: 'Provides clean typed REST contracts today, with audit events mapped to RabbitMQ/Kafka + Outbox Pattern for high-throughput scale.',
        },
      },
    ],
    links: [
      {
        label: { pt: 'Repo: ms-health-monitor', en: 'Repo: ms-health-monitor' },
        url: 'https://github.com/ViniciusSena01/ms-health-monitor',
        kind: 'github',
      },
      {
        label: { pt: 'Repo: ms-orquestrador-fluxos', en: 'Repo: ms-orquestrador-fluxos' },
        url: 'https://github.com/ViniciusSena01/ms-orquestrador-fluxos',
        kind: 'github',
      },
    ],
  },
  {
    id: 'teapoia',
    index: '02',
    title: {
      pt: 'TEApoia — PWA Local-First de Acessibilidade & LGPD (TCC)',
      en: 'TEApoia — Local-First Accessibility & LGPD PWA (Capstone)',
    },
    subtitle: {
      pt: 'API em produção com sincronização idempotente, segurança Anti-IDOR e 15/15 testes',
      en: 'Production API with idempotent sync, Anti-IDOR security, and 15/15 automated tests',
    },
    summary: {
      pt: 'Sistema Progressive Web App (PWA) Local-First para autorregulação sensorial e comunicação assistiva (CAA) de pessoas no espectro autista, operando 100% offline com sincronização idempotente em nuvem e conformidade rigorosa com a LGPD.',
      en: 'Local-First Progressive Web App for sensory self-regulation and assistive communication (AAC) for autistic individuals, working offline-first with idempotent cloud sync and strict LGPD privacy compliance.',
    },
    stage: 'production',
    stageLabel: { pt: 'Em Produção · TCC', en: 'In Production · Capstone' },
    category: 'fullstack',
    year: '2026',
    stack: [
      'Node.js 22',
      'TypeScript 5',
      'Express 4',
      'Prisma ORM',
      'Zod',
      'JWT & BCrypt',
      'React 19',
      'IndexedDB',
      'Service Workers',
    ],
    problem: {
      pt: 'Pessoas no espectro autista precisam de apoio imediato em crises sensoriais mesmo sem internet (transporte, salas de espera), exigindo baixíssima carga cognitiva, privacidade rigorosa de relatos íntimos e zero perda de dados em oscilações de rede.',
      en: 'Autistic individuals need immediate support during sensory overload even without internet access, demanding low cognitive load, strict privacy for sensitive journal entries, and zero data loss across unstable networks.',
    },
    contribution: {
      pt: 'Desenvolvi a API Back-end completa (teapoia-pwa-api), modelagem Prisma, autenticação com verificação de e-mail e recuperação segura, camada LGPD (consentimento granular, portabilidade JSON e exclusão em cascata), suíte de 15 testes automatizados e deploy em produção no Render.',
      en: 'Built the complete Back-end API (teapoia-pwa-api), Prisma schema, secure auth flows, LGPD compliance layer (granular consent, JSON export, cascade deletion), 15 automated tests, and Render production deployment.',
    },
    challenges: [
      {
        pt: 'Sincronização Local-First sem duplicidades: implementada via clientId gerado no dispositivo combinado à constraint única composta (usuarioId, clientId) e resolução de conflitos por timestamp.',
        en: 'Duplicate-free Local-First sync using client-generated clientId combined with a composite unique constraint (usuarioId, clientId) and timestamp conflict resolution.',
      },
      {
        pt: 'Segurança de dados sensíveis: proteção Anti-IDOR filtrando toda operação pelo usuarioId extraído do JWT, rate limiting por IP, bloqueio após 5 falhas e logs sanitizados sem expor diários ou credenciais.',
        en: 'Sensitive data protection via Anti-IDOR ownership checks bound to JWT usuarioId, IP rate limiting, 5-attempt lockouts, and sanitized server logs.',
      },
    ],
    features: [
      {
        pt: 'Suíte nativa Node.js 22 com 15/15 testes automatizados (unitários, integração e teste negativo Anti-IDOR) aprovados.',
        en: 'Native Node.js 22 test suite with 15/15 passing unit, integration, and negative Anti-IDOR security tests.',
      },
      {
        pt: 'Direitos do titular (Art. 18 LGPD): consentimento sem pré-marcação, revogação instantânea, exportação JSON e exclusão em cascata.',
        en: 'Data subject rights (LGPD Art. 18): unchecked granular consent, instant revocation, full JSON portability, and cascade account deletion.',
      },
      {
        pt: 'Implantação em produção em camada gratuita (Render + Vercel) com migrations e seed automatizados no boot.',
        en: 'Zero-cost production deployment (Render + Vercel) with automated boot-time migrations and seeding.',
      },
    ],
    links: [
      {
        label: { pt: 'Repositório API', en: 'API Repository' },
        url: 'https://github.com/ViniciusSena01/teapoia-pwa-api',
        kind: 'github',
      },
      {
        label: { pt: 'API em Produção', en: 'Live API' },
        url: 'https://teapoia-pwa-api.onrender.com',
        kind: 'live',
      },
    ],
  },
  {
    id: 'gestao-academica-api',
    index: '03',
    title: {
      pt: 'API de Gestão Acadêmica — Programas & Bibliografias',
      en: 'Academic Management API — Curricula & Bibliographies',
    },
    subtitle: {
      pt: 'API RESTful Java 21 com Spring Security 6, RBAC, auditoria ISO-8601 e relatórios',
      en: 'Java 21 REST API with Spring Security 6, RBAC, ISO-8601 audit logs, and reports',
    },
    summary: {
      pt: 'Back-end corporativo em Java 21 e Spring Boot 4 para controle institucional de IES, Centros Acadêmicos, Cursos, Docentes e fluxo de aprovação de programas de disciplinas com validação rigorosa e trilha de auditoria.',
      en: 'Enterprise Java 21 and Spring Boot 4 back-end managing institutions, academic departments, faculty, and course syllabus approval workflows with strict validation and audit trails.',
    },
    stage: 'completed',
    stageLabel: { pt: 'Concluído · Java', en: 'Completed · Java' },
    category: 'backend',
    year: '2026',
    stack: [
      'Java 21',
      'Spring Boot 4',
      'Spring Security 6',
      'JWT & BCrypt',
      'JPA / Hibernate 7',
      'PostgreSQL 16',
      'Bean Validation',
      'OpenAPI 3 / Swagger',
    ],
    problem: {
      pt: 'Processos acadêmicos de submissão e revisão de ementas e bibliografias sofrem com falta de rastreabilidade, aprovações informais e inconsistências de regras (como número obrigatório de obras básicas e complementares).',
      en: 'Academic syllabus submission and review workflows often lack traceability, formal approval states, and automated enforcement of institutional bibliography rules.',
    },
    contribution: {
      pt: 'Construção completa da API RESTful, autenticação stateless JWT com 3 níveis de acesso (ADMIN, COLABORADOR/Coordenador e USUARIO/Docente), máquina de estados de aprovação, carga inicial (DataInitializer) e documentação Swagger.',
      en: 'End-to-end REST API implementation, stateless JWT auth with 3 RBAC roles (Admin, Coordinator, Faculty), approval state machine, automated DataInitializer, and Swagger documentation.',
    },
    challenges: [
      {
        pt: 'Implementar validações de domínio compostas: regra exata de 8 bibliografias (3 básicas + 5 complementares), bloqueio de assuntos duplicados e justificativa obrigatória em inativações lógicas e reprovações.',
        en: 'Enforcing composite domain rules: exact 8-book bibliography requirement (3 core + 5 supplementary), duplicate topic blocking, and mandatory justification on soft-deactivation or rejection.',
      },
      {
        pt: 'Garantir rastreabilidade completa registrando ações administrativas no PostgreSQL com usuário autenticado e timestamp ISO-8601.',
        en: 'Ensuring full auditability by recording administrative mutations in PostgreSQL with authenticated actor and ISO-8601 timestamps.',
      },
    ],
    features: [
      {
        pt: 'Fluxo formal de status: aguardando → em análise → validado / invalidado (com motivo obrigatório).',
        en: 'Formal workflow state transitions: pending → under review → approved / rejected (with required reason).',
      },
      {
        pt: 'Endpoints de relatórios consolidados de carga horária docente e status dos programas por centro acadêmico.',
        en: 'Consolidated reporting endpoints for faculty workload and syllabus status by academic department.',
      },
      {
        pt: 'Documentação interativa completa via SpringDoc OpenAPI 3 / Swagger UI.',
        en: 'Complete interactive API documentation via SpringDoc OpenAPI 3 / Swagger UI.',
      },
    ],
    links: [],
    visibilityNote: {
      pt: 'Projeto acadêmico de engenharia back-end (código disponível sob solicitação).',
      en: 'Academic back-end engineering project (code available upon request).',
    },
  },
  {
    id: 'aviv-crm',
    index: '04',
    title: {
      pt: 'AVIV CRM — Plataforma SaaS Multi-tenant & Agentes de IA',
      en: 'AVIV CRM — Multi-tenant SaaS & AI Agents',
    },
    subtitle: {
      pt: 'Engenharia de banco PostgreSQL 17, Row Level Security e triagem inteligente de leads',
      en: 'PostgreSQL 17 database engineering, Row Level Security, and AI lead triage',
    },
    summary: {
      pt: 'Atuação na camada de dados, segurança multi-tenant e automação com agentes de IA durante o ciclo de entrega do MVP de um CRM omnichannel (WhatsApp e Web Chat) na AVIV Tec.',
      en: 'Data layer engineering, multi-tenant security, and AI agent automation delivered during the MVP cycle of an omnichannel CRM (WhatsApp & Web Chat) at AVIV Tec.',
    },
    stage: 'mvp',
    stageLabel: { pt: 'MVP Entregue · Estágio', en: 'MVP Delivered · Internship' },
    category: 'fullstack',
    year: '2026',
    stack: [
      'PostgreSQL 17.6',
      'Supabase',
      'PL/pgSQL',
      'RLS',
      'pg_cron',
      'Vault',
      'Edge Functions',
      'Python & Pydantic',
      'React / TS',
    ],
    problem: {
      pt: 'O ambiente de MVP apresentava riscos críticos típicos de SaaS multi-tenant: vazamento potencial de dados entre empresas, race conditions em chamadas concorrentes e gargalos manuais na qualificação de leads.',
      en: 'The MVP faced critical multi-tenant SaaS risks: potential cross-tenant data leakage, race conditions on concurrent calls, and manual bottlenecks in lead triage.',
    },
    contribution: {
      pt: 'Modelei tabelas relacionais e políticas de Row Level Security (RLS), corrigi falhas de concorrência em RPCs e Edge Functions, configurei rotinas via pg_cron/Vault e integrei pipelines de agentes de IA com validação estrita em Pydantic.',
      en: 'Modeled relational tables and Row Level Security (RLS) policies, resolved concurrency bugs in RPCs/Edge Functions, built pg_cron/Vault automations, and integrated Pydantic-validated AI agent pipelines.',
    },
    challenges: [
      {
        pt: 'Auditar e blindar chamadas RPC e Edge Functions para eliminar inconsistências e assegurar segregação estrita por tenant diretamente no PostgreSQL.',
        en: 'Auditing and hardening RPCs and Edge Functions to eliminate race conditions and guarantee strict tenant isolation inside PostgreSQL.',
      },
      {
        pt: 'Garantir saídas JSON determinísticas nos agentes de IA utilizando validação rigorosa de schemas com Pydantic e function calling.',
        en: 'Guaranteeing deterministic JSON outputs from AI agents via strict Pydantic schema validation and function calling.',
      },
    ],
    features: [
      {
        pt: 'Isolamento nativo por tenant via Row Level Security (RLS) e credenciais protegidas no Supabase Vault.',
        en: 'Native tenant isolation via Row Level Security (RLS) with secrets managed in Supabase Vault.',
      },
      {
        pt: 'Automações agendadas em banco com pg_cron e stored procedures em PL/pgSQL.',
        en: 'Scheduled database automations using pg_cron and PL/pgSQL stored procedures.',
      },
    ],
    links: [],
    visibilityNote: {
      pt: 'Projeto corporativo proprietário (AVIV Tec — repositório privado).',
      en: 'Proprietary corporate project (AVIV Tec — private repository).',
    },
  },
  {
    id: 'nohalt-app',
    index: '05',
    title: {
      pt: 'Nohalt App — Gestão, Agendamento & Sincronização',
      en: 'Nohalt App — Scheduling & Real-Time Synchronization',
    },
    subtitle: {
      pt: 'Back-end orientado a serviços em NestJS com controle transacional e Webhooks',
      en: 'Service-oriented NestJS back-end with transactional concurrency and Webhooks',
    },
    summary: {
      pt: 'Plataforma colaborativa de gestão de disponibilidade de treinadores e agendamento de treinos em tempo real, com integrações externas via Webhooks (Wellhub e TotalPass) e padronização estrita de engenharia.',
      en: 'Collaborative platform managing trainer availability and real-time workout scheduling, featuring Webhook integrations (Wellhub & TotalPass) and strict code quality standards.',
    },
    stage: 'collaborative',
    stageLabel: { pt: 'Projeto Colaborativo · SaaS', en: 'Collaborative · SaaS' },
    category: 'backend',
    year: '2026',
    stack: [
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'Supabase',
      'APIs REST',
      'Webhooks',
      'ESLint & Husky',
      'Git Flow',
    ],
    problem: {
      pt: 'Agendamentos simultâneos e atualizações vindas de agregadores externos geram risco constante de horários duplicados e dessincronização da agenda dos treinadores.',
      en: 'Concurrent bookings and external aggregator updates constantly risk double-booked slots and out-of-sync trainer calendars.',
    },
    contribution: {
      pt: 'Desenvolvimento do back-end orientado a serviços em NestJS, modelagem relacional com constraints de unicidade, consumo/integração de Webhooks (Wellhub e TotalPass) e padronização de qualidade em equipe Scrum.',
      en: 'Built service-oriented NestJS back-end modules, relational schema with uniqueness constraints, Wellhub/TotalPass Webhook integrations, and quality gates inside a Scrum team.',
    },
    challenges: [
      {
        pt: 'Prevenir agendamentos duplicados em cenários de concorrência combinando regras de negócio e constraints relacionais no PostgreSQL.',
        en: 'Preventing double-booking under concurrent requests by combining domain logic with PostgreSQL relational constraints.',
      },
      {
        pt: 'Sincronizar eventos assíncronos de disponibilidade com plataformas externas mantendo idempotência.',
        en: 'Synchronizing asynchronous availability events from third-party platforms idempotently.',
      },
    ],
    features: [
      {
        pt: 'Fluxo colaborativo com ESLint, Husky, commits padronizados e proteção de branches.',
        en: 'Collaborative quality pipeline with ESLint, Husky, standardized commits, and branch protection.',
      },
      {
        pt: 'Integrações em tempo real via Webhooks para fluxos relacionados a Wellhub e TotalPass.',
        en: 'Real-time Webhook integrations covering Wellhub and TotalPass event flows.',
      },
    ],
    links: [],
    visibilityNote: {
      pt: 'Projeto corporativo desenvolvido em equipe (Compile Five — repositório privado).',
      en: 'Team-built corporate project (Compile Five — private repository).',
    },
  },
  {
    id: 'filter-product',
    index: '06',
    title: {
      pt: 'Filter Product — Retail Intelligence & Virtual Threads',
      en: 'Filter Product — Retail Intelligence & Virtual Threads',
    },
    subtitle: {
      pt: 'Processamento paralelo em Java 21 e consultas analíticas SQL para varejo',
      en: 'Java 21 parallel processing and analytical SQL for retail margin analysis',
    },
    summary: {
      pt: 'Back-end modular em Java 21 e Spring Boot voltado à análise de vendas, cálculo paralelo de margem operacional/lucratividade com Virtual Threads e motor de recomendação automatizada.',
      en: 'Modular Java 21 and Spring Boot back-end for sales analytics, parallel operational margin calculations via Virtual Threads, and automated product recommendations.',
    },
    stage: 'completed',
    stageLabel: { pt: 'Concluído · Java 21', en: 'Completed · Java 21' },
    category: 'backend',
    year: '2026',
    stack: [
      'Java 21',
      'Virtual Threads',
      'Spring Boot',
      'Spring Data JPA',
      'PostgreSQL',
      'SQL Analítico',
    ],
    problem: {
      pt: 'Cálculos em lote de margem operacional, lucratividade e previsão de demanda sobre históricos de vendas podem travar threads tradicionais e atrasar decisões comerciais.',
      en: 'Batch margin, profitability, and demand forecasting calculations over sales history can bottleneck traditional threads and slow down retail decisions.',
    },
    contribution: {
      pt: 'Arquitetura em camadas em Java 21, persistência com Spring Data JPA e PostgreSQL, agregações/projeções SQL otimizadas e paralelização das rotinas de cálculo usando Virtual Threads.',
      en: 'Layered Java 21 architecture, Spring Data JPA/PostgreSQL persistence, optimized SQL projections/aggregations, and parallel computation routines using Virtual Threads.',
    },
    challenges: [
      {
        pt: 'Estruturar projeções e agregações SQL eficientes no PostgreSQL para reduzir tráfego desnecessário entre banco e aplicação.',
        en: 'Crafting efficient PostgreSQL projections and aggregations to minimize unnecessary database-to-app payload transfer.',
      },
    ],
    features: [
      {
        pt: 'Processamento paralelo com Java 21 Virtual Threads para cálculos de margem operacional.',
        en: 'Parallel processing via Java 21 Virtual Threads for operational margin calculations.',
      },
      {
        pt: 'Análise preditiva simples de demanda e motor de recomendação de produtos.',
        en: 'Demand forecasting rules and automated product recommendation engine.',
      },
    ],
    links: [
      {
        label: { pt: 'Repositório GitHub', en: 'GitHub Repository' },
        url: 'https://github.com/ViniciusSena01/Filter_Product',
        kind: 'github',
      },
    ],
  },
];

export const TRAJECTORY: TrajectoryEntry[] = [
  {
    id: 'compile-five',
    period: { pt: 'Abril 2026 — Presente', en: 'April 2026 — Present' },
    role: { pt: 'Desenvolvedor de Software', en: 'Software Developer' },
    organization: 'Compile Five',
    location: { pt: 'Remoto', en: 'Remote' },
    type: 'work',
    summary: {
      pt: 'Desenvolvimento back-end de sistemas B2B e plataformas SaaS, atuando desde o levantamento técnico até a entrega em produção.',
      en: 'Back-end development for B2B systems and SaaS platforms, from technical requirements through production delivery.',
    },
    highlights: [
      {
        pt: 'Construção de APIs RESTful e arquitetura em camadas com Java 21, Spring Boot, Spring Data JPA, NestJS e PostgreSQL.',
        en: 'Building RESTful APIs and layered architectures using Java 21, Spring Boot, Spring Data JPA, NestJS, and PostgreSQL.',
      },
      {
        pt: 'Integrações assíncronas via Webhooks (Wellhub, TotalPass, WhatsApp Business) e controle transacional de concorrência.',
        en: 'Asynchronous Webhook integrations (Wellhub, TotalPass, WhatsApp Business) and transactional concurrency control.',
      },
      {
        pt: 'Práticas de qualidade: testes unitários (JUnit/Mockito), Code Review, ESLint/Husky e Git Flow em ciclos Scrum.',
        en: 'Engineering quality practices: unit testing (JUnit/Mockito), Code Review, ESLint/Husky, and Git Flow in Scrum.',
      },
    ],
  },
  {
    id: 'aviv-tec',
    period: { pt: 'Junho 2026 — Agosto 2026', en: 'June 2026 — August 2026' },
    role: {
      pt: 'Estagiário de Desenvolvimento de Software e IA (Projeto MVP)',
      en: 'Software & AI Engineering Intern (MVP Project)',
    },
    organization: 'AVIV Tec',
    location: { pt: 'Híbrido · Salvador, BA', en: 'Hybrid · Salvador, BA' },
    type: 'work',
    summary: {
      pt: 'Participação no ciclo de entrega do MVP de uma plataforma SaaS multi-tenant de CRM omnichannel com agentes de Inteligência Artificial.',
      en: 'Contributed to delivering the MVP of a multi-tenant omnichannel CRM SaaS platform powered by AI agents.',
    },
    highlights: [
      {
        pt: 'Engenharia de banco relacional em PostgreSQL 17.6 (Supabase) com Row Level Security (RLS), PL/pgSQL e pg_cron.',
        en: 'Relational database engineering in PostgreSQL 17.6 (Supabase) with Row Level Security (RLS), PL/pgSQL, and pg_cron.',
      },
      {
        pt: 'Diagnóstico e correção de race conditions, isolamento entre tenants e auditoria de RPCs e Edge Functions.',
        en: 'Diagnosed and fixed race conditions, tenant isolation gaps, and audited RPC and Edge Function calls.',
      },
      {
        pt: 'Orquestração de agentes de IA (Python/Pydantic e function calling) para triagem e extração estruturada de leads.',
        en: 'Orchestrated AI agents (Python/Pydantic and function calling) for automated lead triage and data extraction.',
      },
    ],
  },
  {
    id: 'ucsal-ads',
    period: { pt: 'Conclusão: Dezembro de 2026', en: 'Graduating: December 2026' },
    role: {
      pt: 'Graduação em Análise e Desenvolvimento de Sistemas',
      en: 'Degree in Systems Analysis and Development',
    },
    organization: 'Universidade Católica do Salvador (UCSal)',
    location: { pt: 'Salvador, BA', en: 'Salvador, BA' },
    type: 'education',
    summary: {
      pt: 'Formação superior voltada à engenharia de software, arquitetura de sistemas distribuídos, bancos de dados relacionais e qualidade de software.',
      en: 'Undergraduate degree focused on software engineering, distributed systems architecture, relational databases, and software quality.',
    },
    highlights: [
      {
        pt: 'TCC (TEApoia): PWA Local-First em produção com sincronização idempotente, LGPD e 15/15 testes automatizados.',
        en: 'Capstone (TEApoia): Production Local-First PWA with idempotent sync, LGPD compliance, and 15/15 automated tests.',
      },
      {
        pt: 'Projetos práticos de decomposição de monolito para microsserviços (Spring Cloud) e segurança stateless JWT/RBAC.',
        en: 'Hands-on coursework in monolith-to-microservices decomposition (Spring Cloud) and stateless JWT/RBAC security.',
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Programa Start by Capgemini',
    issuer: 'Capgemini',
    hours: '110h',
    focus: { pt: 'Java, Angular, TypeScript e SQL', en: 'Java, Angular, TypeScript & SQL' },
  },
  {
    name: 'DIO GFT Java Bootcamp',
    issuer: 'Digital Innovation One',
    hours: '65h',
    focus: { pt: 'Java, Spring Boot, JPA e Testes', en: 'Java, Spring Boot, JPA & Testing' },
  },
  {
    name: 'AWS Cibersegurança',
    issuer: 'DIO / AWS',
    hours: '46h',
    focus: { pt: 'Segurança em Nuvem & Governança', en: 'Cloud Security & Governance' },
  },
  {
    name: 'Java Avançado: POO',
    issuer: 'DevSuperior / Nélio Alves',
    hours: '54h',
    focus: { pt: 'POO Avançada, JDBC/JPA e SQL', en: 'Advanced OOP, JDBC/JPA & SQL' },
  },
  {
    name: 'AWS, Docker, Kubernetes e Redes',
    issuer: 'Digital Innovation One',
    hours: '143h',
    focus: { pt: 'Cloud, Containers e Infraestrutura', en: 'Cloud, Containers & Networking' },
  },
  {
    name: 'Microsoft AI-103',
    issuer: 'Microsoft & DIO',
    hours: '18h',
    focus: { pt: 'Inteligência Artificial na Azure', en: 'Artificial Intelligence on Azure' },
  },
  {
    name: 'Bootcamp Corpay Backend',
    issuer: 'Digital Innovation One',
    hours: '60h',
    focus: { pt: 'APIs REST, SQL e Back-end', en: 'REST APIs, SQL & Back-end' },
  },
  {
    name: 'Python para Data Science',
    issuer: 'Alura',
    hours: '60h',
    focus: { pt: 'Pandas, NumPy e ETL', en: 'Pandas, NumPy & ETL' },
  },
];

export type { LocalizedText };
