# Code Nebula V2 — Portfólio de Engenharia de Software

Portfólio profissional de **Vinícius Sena**, desenvolvido com foco em arquitetura limpa, tipografia editorial e apresentação técnica de projetos Back-end, Microsserviços e Engenharia de Dados Relacionais.

## Stack

- **React 19** + **TypeScript 5** (strict mode)
- **Vite 6** + **Tailwind CSS v4**
- **Framer Motion** (transições sutis respeitando `prefers-reduced-motion`)
- **Lucide React**

## Arquitetura do Projeto

```text
src/
├── components/   # Header, SystemTopology (SVG interativo), ProjectDrawer, Reveal, SectionHeading
├── context/      # AppContext (tema Dark/Light + idioma PT-BR/EN persistidos)
├── data/         # Conteúdo estruturado e bilíngue (portfolioData.ts)
├── sections/     # Hero, About, TechStack, Projects, Trajectory, Contact
└── types/        # Contratos TypeScript do domínio do portfólio
```

## Executando Localmente

```bash
npm install
npm run dev
```

Para build de produção:

```bash
npm run build
npm run preview
```
