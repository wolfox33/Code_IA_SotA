---
description: "Coordena revisão ou atualização de AGENTS.md, skills, workflows e recursos do harness."
---

# Manutenção do harness

## Objetivo

Melhorar instruções a partir do comportamento que precisa mudar, preservando os contratos e os caminhos usados pelo projeto.

## Processo

### 1. Escolher a intervenção

- Para criar ou editar uma skill, use [skill-creator](../skills/skill-creator/SKILL.md). Para revisar uma skill ou conflitos entre camadas, use [harness-repair](../skills/harness-repair/SKILL.md).
- Leia o conjunto mínimo de instruções e referências afetadas. Quando a mudança for de roteamento ou comportamento, identifique um caso que deve melhorar e um caso próximo que deve continuar funcionando.

### 2. Executar no escopo solicitado

- Um pedido de diagnóstico termina nos achados. Um pedido de atualização autoriza as correções dentro do escopo. Consulte o usuário quando surgir uma decisão material, ação destrutiva ou mudança fora da autorização original.
- Atualize a fonte responsável e seus consumidores diretos. Ajuste links e casos de avaliação quando o contrato mudar. Preserve alterações preexistentes.

### 3. Verificar e fechar

- Na fonte do scaffold, atualize o [snapshot do catálogo](../skills/skill-creator/references/evaluation.md) antes dos testes quando mudar o conteúdo medido.
- Na fonte do scaffold, execute `npm run validate:harness`, `npm run eval:validate` e `npm test` em `code-ia-sota-cli`. Nos projetos que recebem o scaffold, use os checks instalados no projeto.
- Se alterar acionamento ou comportamento, exercite casos representativos com o cliente pretendido quando disponível. Use a [referência de avaliação](../skills/skill-creator/references/evaluation.md) para distinguir métricas estruturais de comportamento observado.
- Confira referências tocadas e releia o diff. Registre em memória apenas uma decisão ou descoberta durável.

## Verification

- A correção resolve o caso que motivou a mudança e preserva os limites dos fluxos vizinhos.
- O resultado informa quais checks foram executados e o que ainda depende de observação.
