---
name: systematic-debugging
description: "Investigue bugs, regressões, testes falhando e comportamento inesperado. Reproduza ou isole a falha, discrimine causas com evidência e confirme a correção quando solicitada."
metadata:
  archetype: task
  version: "2.0.0"
  status: active
---

# Systematic Debugging

## Objetivo

Descobrir onde o comportamento diverge e obter evidência suficiente para escolher a próxima ação.

## Use this skill when

- Um fluxo, teste ou serviço se comporta de modo inesperado e a causa precisa ser investigada.
- Uma falha é intermitente ou difícil de reproduzir e precisa ser isolada.

## Do not use this skill when

- A tarefa é implementar comportamento novo com resultado claro. Para uma mudança guiada por teste, use [TDD](../test-driven-development/SKILL.md).
- A causa já foi demonstrada e a correção é mecânica. Use a evidência existente e aplique a correção somente quando estiver no escopo.

## Output contracts

Registre comportamento esperado e observado, evidência da causa ou hipótese ainda aberta e resultado da correção quando ela fizer parte do pedido.

## Procedure

### 1. Obter um sinal confiável

- Comece pela falha disponível: teste, entrada real, stack trace, logs ou trace. Reproduza pelo menor caminho que preserve as condições relevantes. Aproveite um reproducer confiável que já exista.
- Para falhas intermitentes ou restritas a outro ambiente, reduza a incerteza com evidências disponíveis. Compare uma execução boa com uma ruim e separe falhas do ambiente de falhas do produto.

### 2. Localizar a divergência

- Siga os dados ou o estado até o primeiro ponto incorreto. Escolha a hipótese que explica o sinal e faça a checagem mais barata que possa derrubá-la. Reuse observações que já discriminam a causa.
- Se precisar instrumentar, registre somente o necessário e remova a instrumentação temporária. Em incidente, uma mitigação reversível e autorizada pode vir antes da investigação completa. Registre seu efeito como mitigação.

### 3. Fechar conforme o pedido

- Em diagnóstico, entregue causa sustentada ou hipótese, evidências e a próxima checagem que distingue as possibilidades.
- Se a correção estiver no escopo, compartilhe a reprodução e a falha observada com [TDD](../test-driven-development/SKILL.md) quando o caso puder guiar a mudança. Use o resultado desse mesmo teste para confirmar a correção. Nos demais casos, corrija a causa e repita a checagem que sustentou o diagnóstico.

## Verification

- A causa foi ligada à divergência por evidência. Quando a reprodução estiver bloqueada, a limitação e a incerteza estão explícitas.
- Uma correção implementada foi verificada pela falha original ou pelo sinal mais próximo disponível.

[Metodologia de diagnóstico do Google SRE](https://sre.google/sre-book/effective-troubleshooting/)
