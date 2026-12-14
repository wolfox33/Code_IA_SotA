# Instruções do repositório

## Contexto

- Consulte [contexto do projeto](.agents/project/context.md) antes de assumir stack, contratos ou comandos. Campos vazios indicam que a informação precisa ser verificada no repositório.
- Use o [perfil do usuário](.agents/USER.md), a [memória do projeto](.agents/project/MEMORY.md) e o [contexto de design](.agents/project/context-design.md) quando forem relevantes. Registre apenas decisões e descobertas duráveis no arquivo responsável.
- Quando o OpenSpec estiver ativo, use os artefatos oficiais como fonte de escopo, critérios e contratos. Em mudanças formais, siga [openspec-bridge](.agents/skills/openspec-bridge/SKILL.md).

## Execução

- Parta do resultado pedido e dos critérios de conclusão. Leia a implementação e as convenções próximas, preserve alterações existentes e limite o diff ao escopo.
- Para trabalho complexo, explicite um plano curto com etapas verificáveis. Prossiga com suposições razoáveis e reversíveis. Peça decisão humana quando a dúvida mudar escopo, contrato, risco ou autorização.
- Preserve contratos existentes ou coordene a migração. Use dependências novas quando a necessidade justificar. Trate erros relevantes e proteja credenciais e dados sensíveis.
- Valide pelo ponto de entrada afetado e rode os checks proporcionais ao risco. Revise o diff e informe o que foi verificado e o que ficou pendente.

## Roteamento

Use as descrições ou a invocação explícita para selecionar skills em `.agents/skills/`. Leia o `SKILL.md` selecionado e abra referências apenas quando o passo precisar delas.

- Escopo ou contrato material em aberto, produto novo com decisões pendentes ou retomada de um plano existente: siga [spec-first](.agents/workflows/spec-first-development.md).
- Decisões de stack, módulos ou arquitetura: use [architecture-generator](.agents/skills/architecture-generator/SKILL.md).
- Bug ou teste falhando: use [systematic-debugging](.agents/skills/systematic-debugging/SKILL.md). Para corrigir regressão reproduzível ou implementar regra de negócio, use [test-driven-development](.agents/skills/test-driven-development/SKILL.md).
- APIs, dados e integrações com requisitos de resiliência: use [backend-resilience-by-design](.agents/skills/backend-resilience-by-design/SKILL.md). Fluxos conversacionais: use [chat-application-engineering](.agents/skills/chat-application-engineering/SKILL.md).
- UI, design system, HTML, CSS, APIs ou desempenho no navegador: use [frontend-design](.agents/skills/frontend-design/SKILL.md). Para vistas C4 solicitadas ou mantidas pelo projeto, use [c4-architecture](.agents/skills/c4-architecture/SKILL.md).
- Para iniciar um ciclo de pesquisa de sinal ou estratégia quantitativa, siga [quant-research-loop](.agents/workflows/quant-research-loop.md). Para escolher problemas, rever a direção ou aprender com experimentos em qualquer área, use [research-mindset](.agents/skills/research-mindset/SKILL.md).
- Manutenção de instruções, skills ou workflows: siga [harness-maintenance](.agents/workflows/harness-maintenance.md).
- Antes de concluir uma mudança significativa: use [verification-before-completion](.agents/skills/verification-before-completion/SKILL.md).

Consulte os papéis de `.agents/subagents/` quando houver revisão independente, risco operacional ou trabalho com resultado bem delimitado que possa avançar em paralelo. Mantenha a integração e a verificação final com o agente principal.
