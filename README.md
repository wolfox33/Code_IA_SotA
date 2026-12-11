# Agent Harness

Harness reutilizavel para tornar repositorios agent-ready com baixo custo de contexto, regras claras e capacidades carregadas sob demanda.

## Objetivo

- Manter `AGENTS.md` como entrypoint leve e sempre ativo.
- Separar politica global, contexto do projeto, skills, workflows e subagents.
- Favorecer descoberta progressiva: ler pouco primeiro, aprofundar apenas quando necessario.
- Permitir manutencao evolutiva sob demanda, sem automacao implicita ou refactors espontaneos.

## Estrutura

```text
.
├── AGENTS.md
├── README.md
└── .agents/
    ├── USER.md
    ├── project/
    │   ├── context.md
    │   ├── context-design.md
    │   └── MEMORY.md
    ├── skills/
    │   └── <skill-name>/
    │       ├── SKILL.md
    │       └── references/
    ├── subagents/
    │   └── <subagent-name>.md
    └── workflows/
        └── <workflow-name>.md
```

## Responsabilidades

- `AGENTS.md`: politica global, loop padrao, roteamento de capacidades e referencias rapidas.
- `.agents/project/context.md`: cache vivo de fatos estruturais do projeto; vazio nao bloqueia trabalho.
- `.agents/project/context-design.md`: contexto de design system apenas para tarefas de UI/frontend.
- `.agents/project/MEMORY.md`: fatos emergentes, decisoes duraveis, workarounds e licoes do projeto consumidor.
- `.agents/skills/*/SKILL.md`: capacidades operacionais especializadas.
- `.agents/skills/*/references/`: conhecimento denso ou raro carregado apenas quando necessario.
- `.agents/workflows/`: processos sequenciais reutilizaveis.
- `.agents/subagents/`: perfis excepcionais para revisao independente, risco operacional, paralelismo util ou handoff claro.

## Uso do harness

Comece pelo [AGENTS.md](AGENTS.md). As descrições das skills orientam a seleção e os recursos internos são lidos quando a tarefa precisa deles. O [contexto do projeto](.agents/project/context.md), o [contexto de design](.agents/project/context-design.md) e a [memória](.agents/project/MEMORY.md) guardam informações que o projeto consumidor confirma.

## Autoria e manutenção

- [Skill Creator](.agents/skills/skill-creator/SKILL.md) orienta a criação e a atualização de skills.
- [Harness Repair](.agents/skills/harness-repair/SKILL.md) cobre revisão individual de skills e problemas entre camadas do harness.
- [Manutenção do harness](.agents/workflows/harness-maintenance.md) define o fluxo de edição e os checks na fonte do scaffold.
- [Avaliação de skills](.agents/skills/skill-creator/references/evaluation.md) registra como medir descoberta, acionamento e resultado.

Para conferir uma mudança neste repositório, rode os checks localmente a partir da raiz:

```sh
cd code-ia-sota-cli
npm ci
npm run validate:harness
npm test
npm run eval:validate
```

## Workflows e revisão independente

Use [spec-first](.agents/workflows/spec-first-development.md) para planejar produtos locais ou fechar escopo e contratos. O workflow reaproveita a documentação existente e usa OpenSpec quando o projeto o adota. Para decisões de stack e módulos, use [Arquitetura e stack](.agents/skills/architecture-generator/SKILL.md).

Os papéis de [reviewer](.agents/subagents/reviewer.md) e [devops](.agents/subagents/devops.md) oferecem orientação para trabalho delegado com escopo definido.

## Fora Do Escopo

- Auto-refatoracao sem pedido ou aprovacao.
- Mirrors obrigatorios para ferramentas especificas.
- CLI ou CI obrigatorios para validar o harness.
- Metricas obrigatorias de densidade/lifecycle.
- Documentacao de produto consumidor dentro do harness base.
