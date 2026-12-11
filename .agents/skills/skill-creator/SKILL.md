---
name: skill-creator
description: "Crie ou atualize uma skill reutilizável em .agents/skills a partir de um fluxo real ou problema recorrente. Defina o gatilho, o procedimento mínimo e os casos de verificação."
metadata:
  archetype: task
  version: "2.0.0"
  status: active
---

# Skill Creator

## Objetivo

Transformar experiência comprovada ou correções recorrentes em instruções que o agente consiga selecionar e aplicar com evidência de resultado.

## Use this skill when

- Criar uma skill ou alterar a ativação, o procedimento ou o contrato de uma skill existente.
- Extrair um fluxo reutilizável de uma execução bem-sucedida, exemplo do projeto ou feedback recorrente.

## Do not use this skill when

- O pedido é apenas de revisão ou diagnóstico. Use [harness-repair](../harness-repair/SKILL.md).
- A instrução se aplica sempre neste repositório ou descreve uma tarefa única. Use a política do repositório ou o contexto da tarefa, conforme o caso.

## Output contracts

Entregue a skill criada ou atualizada, com gatilho, limites, resultado verificável e evidência das validações feitas. Identifique a limitação quando uma execução representativa estiver indisponível.

## Procedure

### 1. Partir de um caso real

- Escolha um fluxo representativo, o resultado esperado e um erro que a skill deve evitar. Extraia decisões do código, documentação oficial, exemplos do usuário ou observações de uma execução.
- Em atualização, leia a skill atual e preserve a versão anterior como referência de comparação. Pergunte apenas sobre decisões materiais que as fontes disponíveis não resolvem.

### 2. Escrever o mínimo que muda o resultado

- Escreva `description` começando pelo trabalho concreto e use a linguagem que aparece nos pedidos. Delimite casos parecidos para evitar acionamento indevido.
- Especifique entradas, resultado e critérios de aceitação. Prescreva passos quando a ordem ou a operação for frágil. Em escolhas reversíveis, dê um padrão e deixe o agente decidir a execução.
- Use [estrutura local](references/structure.md) e [frontmatter](references/frontmatter.md). Vincule recursos pelo passo que precisa deles. Inclua scripts quando a execução determinística ou repetida justificar o custo.

### 3. Exercitar seleção e resultado

- Teste pedidos positivos diretos e indiretos, além de um negativo parecido. Use a seleção implícita para medir acionamento.
- Execute um caso de resultado com a skill selecionada. Se a mudança promete melhorar comportamento, compare com a versão anterior ou sem a skill, mantendo as demais condições comparáveis.
- Use [avaliação de skills](references/evaluation.md) para casos, comandos e evidência. Ajuste a instrução que explica a falha observada.

## Verification

- Os metadados são válidos no padrão Agent Skills e o corpo atende ao contrato local do arquétipo.
- Gatilho, limites, recursos e referências são utilizáveis no cliente pretendido.
- A entrega esperada e as falhas relevantes são verificáveis. O relato distingue inspeção estrutural de execução com o agente.

## References

- [Frontmatter](references/frontmatter.md) e [estrutura local](references/structure.md) para editar o arquivo.
- [Avaliação de skills](references/evaluation.md) para testar o gatilho e o resultado.
