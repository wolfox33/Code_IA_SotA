---
name: c4-architecture
description: "Crie ou atualize uma vista C4 em Mermaid quando o pedido exigir um diagrama ou quando uma decisão de arquitetura afetar uma vista mantida pelo projeto."
metadata:
  archetype: task
  version: "2.0.0"
  status: active
---

# C4 Architecture

## Objetivo

Comunicar uma arquitetura conhecida com a vista C4 mínima que responde à pergunta do leitor.

## Use this skill when

- O usuário pede uma vista C4.
- Uma mudança de arquitetura afeta um diagrama já mantido como parte da documentação do projeto.

## Do not use this skill when

- A tarefa se restringe a decidir arquitetura ou stack. Use [architecture-generator](../architecture-generator/SKILL.md).
- O pedido já tem documentação suficiente e não requer criação ou sincronização de vistas.

## Output contracts

Entregue a vista relevante em Mermaid no destino adotado pelo projeto ou pedido pelo usuário. Os elementos e relações devem corresponder à fonte de arquitetura.

## Procedure

### 1. Escolher a fonte e o nível

- Leia as decisões e o código necessários para representar o sistema. Use `ARCHITECTURE.md` quando for a fonte mantida pelo projeto. Em um pedido de arquitetura e diagrama, defina as decisões técnicas antes de derivar a vista. Distinga comportamento existente de arquitetura proposta.
- Escolha Context para atores e limites, Container para unidades executáveis, Component para partes de um container, Dynamic para sequência e Deployment para topologia. Use os níveis que responderem ao pedido.

### 2. Gerar ou sincronizar

- Consulte a [sintaxe](references/c4-syntax.md). Use nomes e relações claros. Preserve vistas existentes que continuem corretas.
- Quando uma decisão registrada mudar, mantenha o diagrama derivado coerente com ela. Siga o destino do projeto para vistas gerais ou associadas a uma mudança.

## Verification

- O Mermaid corresponde à fonte e o nível resolve a pergunta do leitor.
- A vista atualizada permanece coerente com a documentação de arquitetura que já existe.

## References

- [Sintaxe C4 em Mermaid](references/c4-syntax.md)
- [Padrões de diagramação](references/advanced-patterns.md) e [erros comuns](references/common-mistakes.md)

As referências foram adaptadas da skill `c4-architecture` de `softaworks/agent-toolkit`.
