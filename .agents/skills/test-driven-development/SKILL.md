---
name: test-driven-development
description: "Use um teste comportamental para guiar correções reproduzíveis e regras novas. Reaproveite a cobertura existente, demonstre falha e correção com Red–Green–Refactor e cubra a lacuna relevante."
metadata:
  archetype: task
  version: "2.0.0"
  status: active
---

# Test-Driven Development

## Objetivo

Demonstrar que o comportamento solicitado muda com a implementação e proteger o contrato contra regressões.

## Use this skill when

- Implementar uma correção reproduzível ou uma regra nova com resultado observável.
- Alterar um contrato cuja falha possa ser demonstrada por teste focado.

## Do not use this skill when

- O pedido é só de diagnóstico. Use [systematic-debugging](../systematic-debugging/SKILL.md).
- A alteração é mecânica, documental ou sem mudança de comportamento. Verifique a alteração pelo meio adequado.

## Output contracts

Entregue a mudança com evidência do comportamento antes e depois. Se um teste automatizado não puder reproduzir o caso, indique a limitação e a evidência alternativa obtida.

## Procedure

### 1. Encontrar a lacuna

- Defina o comportamento observável e procure cobertura equivalente. Reuse um teste que já reproduza a falha ou estenda um caso próximo. Crie um teste para uma lacuna de cobertura identificada.
- Escolha o menor alcance que preserve o risco. Uma função pura pode caber num teste unitário. Persistência, concorrência e contratos entre camadas podem exigir integração. Use ponta a ponta quando o fluxo completo fizer parte da garantia.

### 2. Red e Green

- Use o RED já observado quando o diagnóstico executou o mesmo teste nas condições relevantes. Caso contrário, rode o teste focado antes da alteração e confirme que ele falha pelo comportamento esperado. Controle relógio, rede ou ordem de execução quando afetarem o resultado.
- Faça a menor mudança correta e rode o mesmo caso. Afirme o resultado ou efeito observável. Texto literal, ordem ou interação interna entram na asserção quando forem parte do contrato.
- Se o caso já passar, verifique se a cobertura é adequada ou se as condições da falha estão ausentes. Preserve expectativas válidas e atualize-as apenas quando o contrato mudar.

### 3. Refatorar quando houver ganho

- Refatore quando isso simplificar a implementação ou os testes. Repita o caso afetado e encaminhe os checks adicionais proporcionais ao impacto para [verificação final](../verification-before-completion/SKILL.md).

## Verification

- O teste cobre uma lacuna relevante ou reaproveita a cobertura existente.
- O resultado antes e depois foi observado, ou a limitação e a evidência mais próxima ficaram registradas.

[Red–Green–Refactor](https://martinfowler.com/bliki/TestDrivenDevelopment.html)
