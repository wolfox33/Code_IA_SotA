---
name: harness-repair
description: "Revise uma skill ou diagnostique o harness como conjunto. Encontre falhas de descoberta, roteamento, instruções conflitantes e excesso de contexto, com evidência e correção verificável."
metadata:
  archetype: task
  version: "3.0.0"
  status: active
---

# Revisão do harness

## Objetivo

Identificar o menor reparo que melhora o resultado de uma skill ou do conjunto de instruções do agente.

## Use this skill when

- Revisar prontidão, ativação, execução ou limites de uma skill.
- Investigar duplicação, conflitos ou falhas de descoberta entre `AGENTS.md`, skills, workflows e subagents.

## Do not use this skill when

- A edição já foi definida e cabe em uma skill. Use [skill-creator](../skill-creator/SKILL.md).
- A investigação trata do comportamento da aplicação. Use a skill técnica que corresponda à falha.

## Output contracts

Informe os achados acionáveis, a evidência, o impacto e a menor correção verificável. Quando o pedido for de prontidão, indique se a skill está pronta, pronta com ressalvas ou precisa de correção.

## Procedure

### 1. Localizar o problema

- Comece pelo pedido, comportamento e cliente em uso. Numa revisão pontual, leia a skill e suas dependências diretas. Valide metadados, recursos, gatilhos e critérios de entrega.
- Se o problema atravessar artefatos, siga o caminho efetivo das instruções. Use [governança](references/governance.md) para verificar precedência e localizar a camada responsável.

### 2. Verificar o impacto e propor a correção

- Use um caso representativo e, para gatilhos, um caso próximo que deve continuar fora do escopo. Priorize orientação que reduz falhas ou decide algo que o agente não consegue inferir com confiança.
- Compare a menor mudança ao comportamento esperado. Distinga execução observada de inspeção ou hipótese. Use a [referência de avaliação](../skill-creator/references/evaluation.md) quando precisar testar ativação ou o resultado.
- Quando houver edição autorizada, siga [harness-maintenance](../../workflows/harness-maintenance.md). Em auditoria em leitura, entregue os achados e critérios de correção.

## Verification

- Cada achado indica onde o comportamento se origina e como verificar a correção.
- A proposta preserva contratos e consumidores que continuam válidos.
- O relato distingue o que foi observado do que ainda depende de teste.
