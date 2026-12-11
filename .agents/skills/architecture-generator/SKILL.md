---
name: architecture-generator
description: "Decida stack, fronteiras entre módulos ou arquitetura de um projeto ou alteração técnica. Use os requisitos e as convenções existentes para escolher a menor solução viável e registrar trade-offs."
metadata:
  archetype: task
  version: "2.0.0"
  status: active
---

# Arquitetura e stack

## Objetivo

Definir como implementar o que já está claro no pedido, com decisões técnicas proporcionais às necessidades do projeto.

## Use this skill when

- Escolher ou rever tecnologia, persistência, runtime ou dependências estruturais.
- Definir fronteiras entre módulos, contratos de integração ou mudanças de arquitetura.
- Criar ou revisar `ARCHITECTURE.md` quando o pedido ou a convenção do projeto usar esse artefato.

## Do not use this skill when

- A dúvida em aberto é de valor, escopo ou regra de produto. Use [spec-first](../../workflows/spec-first-development.md).
- A tarefa é uma correção local em arquitetura estabelecida ou pede somente uma [vista C4](../c4-architecture/SKILL.md).

## Output contracts

Entregue a decisão técnica, os motivos, o custo de mudança e as restrições que a implementação precisa preservar. Use o artefato existente ou solicitado quando a decisão precisar persistir.

## Procedure

### 1. Delimitar a decisão

- Leia as fontes de requisitos existentes e verifique a stack, contratos, estrutura e opções já adotadas. Se o projeto tiver um PRD aprovado, use seus requisitos como entrada.
- Identifique o que precisa mudar e o que pode ser reaproveitado. Use [decisões técnicas](references/decisoes-tecnicas.md) para comparar stack ou fronteiras que afetem a manutenção.

### 2. Fechar o suficiente para implementar

- Escolha a alternativa mais simples que preserva as garantias relevantes. Descreva caminho de dados, ownership e integrações quando afetarem a decisão. Para mudanças incompatíveis, registre como migrar ou manter compatibilidade.
- Inclua segurança, consistência, operação e verificações conforme o alcance real. Use [resiliência backend](../backend-resilience-by-design/SKILL.md) para cenários de falha parcial ou concorrência que exigirem uma decisão.
- Atualize a fonte de arquitetura do projeto quando necessário. Use [C4](../c4-architecture/SKILL.md) quando uma vista for solicitada ou uma vista mantida pelo projeto ficar desatualizada.

## Verification

- Cada decisão responde a uma necessidade verificável do projeto.
- A stack proposta é compatível com as restrições conhecidas e as fronteiras têm responsáveis e contratos claros quando aplicável.
- Artefatos solicitados ou atualizados usam a mesma decisão como fonte.
