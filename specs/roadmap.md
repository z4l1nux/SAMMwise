# Roadmap

Fases marcadas com ✅ já estão implementadas (reconstruídas a partir do git log e do código atual).
Próxima fase a ser definida em sessão futura.

## Phase 1 — Core Assessment Engine ✅
- [x] Survey engine com survey-core/survey-react-ui
- [x] 5 funções de negócio SAMM (Governance, Design, Implementation, Verification, Operations) + Details
- [x] 15 práticas com painéis (`surveypanels/<domain>/<practice>.ts`)
- [x] Cálculo de score por prática/função/geral em `features/assessment/graphs/testCalculator.ts`
- [x] Persistência via sessionStorage (`assessmentState`)

## Phase 2 — Visualização & Comparação ✅
- [x] Radar (Spider) por função e por prática
- [x] Bar chart por função e por prática
- [x] Donut de distribuição de respostas
- [x] Comparação com avaliação anterior carregada via JSON
- [x] Bandas interpretativas (Initial / Managed / Defined / Optimized)

## Phase 3 — i18n EN/PT-BR ✅
- [x] next-intl v4 com namespaces (nav, home, assessment, results, charts, upload, footer, buttons, errors, llm, meta)
- [x] survey-core locale registrado em `survey-pt.ts`
- [x] Função `translateSurvey` em `translations-pt.ts` para traduzir conteúdo do questionário

## Phase 4 — PDF Export ✅
- [x] jsPDF + html-to-image em `lib/exportPdf.ts`
- [x] `prepareForCapture` (Tailwind color resolution + backdrop-filter neutralization)
- [x] Page-break inteligente baseado em rows de fundo (`calculatePageBreaks`)
- [x] Composição de chart canvases para preservar nitidez
- [x] 123 testes cobrindo as funções públicas

## Phase 5 — LLM Analysis ✅
- [x] 4 providers (Anthropic, OpenAI, Gemini, Ollama)
- [x] AES-GCM 256-bit com Web Crypto, JWK em localStorage
- [x] Proxy `pages/api/llm.ts` para evitar CORS
- [x] Auto-analysis toggle persistido com `sammwise_llm_settings`
- [x] Análise embutida no JSON de resultados (persiste no import)

## Phase 6 — TypeScript Migration ✅
- [x] Migração completa JS→TS (commit `3b07bb3`)
- [x] tsconfig com `moduleResolution: bundler`, `jsx: react-jsx`, `strict: false` (legado)
- [x] tsgo (`@typescript/native-preview`) configurado em `npm run typecheck`
- [x] `@types/jest` + `"types": ["jest", "node"]` para resolução em tests
- [x] 0 erros no `tsgo --noEmit`

## Phase 7 — Security Scanning (Shift-Left) ✅
- [x] Semgrep workflow (`cicd.semgrep-reusable.yml`) com PARANOIA_LEVEL=2
- [x] Vet (safedep) workflow para SCA (`vet-sca-reusable.yml`)
- [x] TruffleHog workflow com `--results=verified,unknown,unverified` (`trufflehog.yml`)
- [x] Docker build & push (Hub + GHCR) em `action.yml`

## Phase 8 — Dark Theme Redesign ✅
- [x] Glassmorphism `#0f111a` em todas as páginas
- [x] Tailwind v4 CSS-first (sem CSS modules legado)
- [x] Framer Motion em interações
- [x] SurveyJS overrides de CSS variables para dark
- [x] Charts adaptados (legends, gridlines, axes para dark)

## Phase 9 — SDSD Adoption ✅
- [x] specs/mission.md, tech-stack.md, roadmap.md
- [x] AGENTS.md (fonte única de regras) + CLAUDE.md (export)
- [x] CHANGELOG.md inicial

## Phase 10 — Maturity Targets, Gap Analysis & Action Plans ✅
- [x] Camada de domínio em `features/maturity/`: `practiceCatalog.ts` (fonte única das 5 BF × 3 práticas), `targets.ts`, `gapAnalysis.ts`, `actionPlans.ts`
- [x] Página `/targets` — meta 0–3 por prática (slider + notes + presets), persistida em `localStorage` (`sammwise_targets`)
- [x] Gap analysis em `/results` — KPIs, radar atual×meta, barras dos maiores gaps, tabela; entra no export PDF
- [x] Página `/action-plans` — CRUD de tarefas de remediação (status/prioridade/owner/prazo), badge de atraso e filtros (`sammwise_action_plans`)
- [x] Prompt de IA enriquecido com targets/gaps (prioriza os maiores gaps)
- [x] i18n: namespace `maturity` + chaves `nav`/`meta` (paridade EN/PT)
- [x] +45 testes unitários (123 → 168); guard de drift do catálogo vs `assessmentCalculator`
- [x] Spec `specs/2026-06-12-maturity-targets-gap-plans/`

## Phase 11 — OWASP SAMM 2.2.0 ✅

- [x] Questionário atualizado para o texto oficial do SAMM 2.2.0 (títulos, critérios, opções de resposta); estrutura e ids inalterados, respostas continuam por posição
- [x] Tradução PT acompanhando; `Environment Management` com título traduzido
- [x] `"SAMM Version": "2.2.0"` gravado nos JSON exportados e citado no prompt de IA
- [x] Fixture do modelo oficial + 17 testes de fidelidade (168 → 185)
- [x] Spec `specs/2026-12-25-samm-2-2-0/`
- Decisão: a prática "Security Architecture" continua exibida com esse nome (o oficial é "Secure Architecture"), e targets/planos continuam indexados por "Security Architecture", "Requirements Testing" e "Operations Management" (as duas últimas são exibidas com os nomes oficiais); renomear as chaves exigiria migrar o `localStorage`

## Phase 12 — Remoção do branding OWASP ✅

- [x] Logo/wordmark da OWASP removidos do navbar, rodapé e README; textos "OWASP Foundation", "Made with ❤️ by the OWASP Community" e link do Slack removidos
- [x] Badge de licença aponta para este repositório; crédito do modelo (CC BY-SA 4.0) mantido no rodapé e README
- [x] Teste de guarda (`__tests__/branding.test.ts`); spec `specs/2026-12-25-remove-owasp-branding/`

## Phase 13 — Correção do gauge de pontuação ✅

- [x] Arco do gauge proporcional à pontuação (a parte vazia era uma fatia fixa de 100, então 46% desenhava ~57° em vez de 83°); trilho neutro para a parte vazia
- [x] Texto do gauge claro (era preto sobre o cartão escuro); a página de resultados deixa de forçar `#000000`
- [x] Lógica das fatias em `gaugeData.ts` (pura, testável sem canvas) e `__tests__/gaugeData.test.ts`; spec `specs/2026-12-25-gauge-chart/`

## Próximas Fases

Definidas em sessão futura. Candidatas levantadas mas não priorizadas:

- **Polish & UX**: cobertura de testes em pages/, acessibilidade WCAG AA, performance budget, validação server-side de inputs.
- **Verification Levels (importado do AISVS fork)**: heatmap L1/L2/L3 e compliance % adaptado para SAMM (se fizer sentido conceitualmente para o modelo SAMM).
- **CI/CD reforçado**: matrix de Node versions, smoke test E2E (Playwright), lighthouse-ci.
