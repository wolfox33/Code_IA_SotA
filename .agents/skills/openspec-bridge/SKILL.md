---
name: openspec-bridge
description: "Use para uma mudança formal em projeto que adota OpenSpec ou quando o usuário pede explicitamente para avaliar ou iniciar OpenSpec. Siga o fluxo oficial da instalação do projeto."
metadata:
  archetype: task
  version: "2.0.0"
  status: active
---

# OpenSpec Bridge

## Objetivo

Encaminhar a mudança à fonte oficial de requisitos e critérios quando o projeto escolheu OpenSpec.

## Use this skill when

- O pedido exige trabalho formal em um projeto com OpenSpec ativo.
- O usuário quer avaliar ou iniciar a adoção do OpenSpec.

## Do not use this skill when

- O projeto usa apenas planejamento local e o pedido pode ser atendido pelo [spec-first](../../workflows/spec-first-development.md).
- A edição é pequena e o projeto dispensa uma mudança formal para esse tipo de tarefa.

## Output contracts

Identifique o estado da adoção, o artefato ou ação oficial aplicável e o resultado da etapa autorizada.

## Procedure

### 1. Confirmar o fluxo do projeto

- Consulte o contexto, a configuração e os artefatos existentes. Use o escopo e as decisões já registradas. Um roadmap ajuda quando já existe.
- Para adoção pedida pelo usuário, confira o fluxo oficial da versão em uso antes de inicializar. Inicialize quando o pedido incluir essa ação.

### 2. Usar a ação oficial correspondente

- Use os comandos e skills fornecidos pela instalação do projeto para explorar, propor, aplicar, sincronizar ou arquivar conforme a etapa autorizada. Reaproveite a mudança existente quando já houver uma.
- Preserve o OpenSpec como fonte dos critérios. Atualize a documentação de arquitetura afetada quando ela for mantida pelo projeto. Sincronize C4 se houver vista relevante criada ou solicitada.

## Verification

- O resultado usa o fluxo oficial da instalação e atende à etapa solicitada.
- Requisitos, critérios de aceitação e decisões ficam rastreáveis à fonte do projeto.
