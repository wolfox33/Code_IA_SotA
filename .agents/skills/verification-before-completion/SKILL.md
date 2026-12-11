---
name: verification-before-completion
description: "Conclua mudanças com evidência. Compare pedido, diff e comportamento, reaproveite checks válidos e amplie a verificação quando o risco ou o impacto pedir."
metadata:
  archetype: task
  version: "2.1.0"
  status: active
---

# Verification Before Completion

## Objetivo

Confirmar a entrega com a evidência que pode mudar a decisão de concluir.

## Use this skill when

- Fechar uma mudança relevante de código, contrato, configuração, skill ou workflow.
- Confirmar uma entrega após testes, inspeção ou execução pelo caminho normal.

## Do not use this skill when

- A tarefa é só leitura ou explicação. Para edição trivial, basta conferir a própria alteração.

## Output contracts

Informe o que foi entregue, as evidências de conclusão e qualquer check falho, bloqueado ou sem cobertura que afete a confiança na entrega.

## Procedure

### 1. Conferir escopo e evidências existentes

- Compare o pedido com o diff e com o caminho que o usuário usa. Preserve alterações preexistentes e verifique referências, dependências e contratos afetados.
- Reuse checks executados durante a implementação quando ainda cobrirem o comportamento e as condições relevantes do diff final. Rode novamente o que uma alteração posterior puder invalidar.

### 2. Fechar as lacunas proporcionais ao risco

- Comece pelos checks focados. Amplie para testes de dependências ou para a suíte do projeto quando o impacto for transversal ou incerto, quando os checks mudarem ou quando o projeto exigir.
- Para mudanças com risco relevante ou revisão solicitada, acione o [reviewer](../../subagents/reviewer.md) com escopo e critérios claros. Use os achados para corrigir e repetir as verificações afetadas.
- Diferencie falha introduzida pela mudança, falha preexistente demonstrada e bloqueio de execução. Registre o motivo e a evidência alternativa quando faltar uma confirmação.

## Verification

- Cada afirmação de conclusão corresponde a execução observada ou inspeção identificada.
- Validação estrutural, teste de comportamento e revisão independente sustentam as conclusões que cada uma consegue verificar.
