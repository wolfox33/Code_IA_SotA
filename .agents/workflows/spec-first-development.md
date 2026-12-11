---
description: "Planeje produtos locais e resolva lacunas materiais de escopo, contrato ou aceitação antes de implementar."
---

# Spec-First Development

Use quando uma decisão de produto ou contrato em aberto puder mudar a implementação. Pedidos claros e reversíveis podem seguir com um plano curto.

## Processo

1. Leia o [contexto do projeto](../project/context.md), o pedido e o que já existe. Identifique o resultado, os usuários ou fluxos afetados e os critérios de aceitação observáveis.
2. Resolva o que puder com evidência do repositório. Em produto novo, teste as premissas de valor, escopo e risco que mudariam a primeira entrega. Faça uma pergunta quando faltar uma decisão material. Continue no que puder ser resolvido de forma independente.
3. Registre somente o que o projeto precisa recuperar depois. Em um projeto local novo, objetivo, limites, critérios de aceite e uma sequência curta de etapas podem ficar no pedido, no plano ou em um documento existente. Crie Discovery, PRD, Architecture ou Roadmap quando forem solicitados ou fizerem parte do fluxo adotado. Retome do ponto atual e respeite aprovações pendentes nesse fluxo.
4. Quando a etapa autorizada incluir decisão de stack, fronteira de módulo ou arquitetura, use [architecture-generator](../skills/architecture-generator/SKILL.md). Para mudanças formais em projetos que adotam OpenSpec, use [openspec-bridge](../skills/openspec-bridge/SKILL.md).
5. Avance até a etapa autorizada pelo pedido. Quando houver implementação, verifique os critérios combinados e atualize a fonte de escopo se uma decisão mudar.

## Verification

- Os critérios permitem verificar o resultado e a sequência respeita dependências relevantes.
- A orientação fica na fonte existente, inclusive OpenSpec quando aplicável.
- Dúvidas e aprovações pendentes afetam somente o trabalho que depende delas.
