---
name: frontend-design
description: "Use para criar ou revisar interfaces web e decidir sobre HTML, CSS, APIs ou desempenho no navegador. Aplica o design system do projeto e consulta Modern Web Guidance sob demanda."
metadata:
  archetype: task
  model: inherit
  version: "2.0.0"
  author: "Custom Stack"
  category: "development"
  complexity: 5
  status: active
  tags:
    - frontend
    - design
    - ui
    - accessibility
    - responsive
---

# Frontend Design

## Objetivo

Entregar interfaces que facilitam a ação principal, seguem a linguagem visual do produto e funcionam para os usuários e navegadores que o projeto atende.

## Use this skill when

- Criar ou revisar telas, formulários, componentes, layout, estados ou interações.
- Ajustar legibilidade, acessibilidade, responsividade, motion ou tokens.
- Escolher uma abordagem de plataforma para comportamento ou desempenho no navegador, inclusive em mudanças sem impacto visual.
- Documentar ou aplicar um design system.

## Do not use this skill when

- A mudança for mecânica ou restrita a lógica de negócio, API, renderização no servidor ou cache, sem impacto na experiência da interface.
- A tarefa for decidir a stack de um projeto. Use [architecture-generator](../architecture-generator/SKILL.md).

## Output contracts

- Interface coerente com os componentes e tokens do projeto, com estados e interações adequados ao fluxo.
- Decisões de plataforma justificadas quando afetam compatibilidade, dependências ou comportamento.
- Evidência proporcional ao impacto, incluindo validação renderizada para mudanças visuais significativas quando disponível.

## Procedure

### 1. Entender o projeto

Para mudanças de interface, leia `.agents/project/context-design.md` e o `DESIGN.md` do projeto, se houver. Examine os componentes e estilos existentes. Identifique usuário, ação principal, densidade e hierarquia antes de compor a tela.

### 2. Escolher a implementação

Reaproveite os componentes e tokens que atendem ao fluxo. Avalie se HTML semântico e CSS resolvem comportamentos novos com o suporte necessário antes de acrescentar JavaScript ou dependências. Para decisões de plataforma, consulte [Modern Web Guidance](references/modern-web-guidance.md) pelo problema concreto. Pule a consulta quando a mudança se limitar a aplicar uma solução já definida no projeto.

### 3. Implementar e revisar

Faça o layout responder ao conteúdo e ao espaço disponível. Use pontos de quebra onde a composição precisa mudar e teste componentes reutilizáveis também em contêineres estreitos. Cubra os estados relevantes e preserve a operação por teclado e com movimento reduzido.

Revise a interface renderizada com conteúdo representativo em tamanhos relevantes. Consulte a referência de acessibilidade para as interações alteradas e use a crítica visual para mudanças de maior impacto.

## Verification

- A ação principal é clara e a interface usa as convenções de design encontradas no projeto.
- Conteúdo e controles continuam utilizáveis no espaço disponível, inclusive com texto extenso e zoom quando aplicável.
- Estados e interações afetados foram exercitados. Verifique teclado, foco e movimento reduzido conforme o fluxo.
- Recursos de plataforma adotados atendem aos navegadores-alvo. Quando houver fallback, verifique o comportamento essencial nesse caminho.
- Registre o que foi validado no navegador e o que ficou sem verificação.

## References

- [Modern Web Guidance](references/modern-web-guidance.md) para consulta sob demanda e critérios de compatibilidade.
- [Acessibilidade](references/accessibility.md) para critérios e verificações manuais.
- [Crítica visual](references/visual-anti-patterns.md) para revisar composição e acabamento.
