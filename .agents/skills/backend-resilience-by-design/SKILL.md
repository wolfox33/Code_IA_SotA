---
name: backend-resilience-by-design
description: "Projete ou revise resiliência em APIs, dados, jobs e integrações backend. Escolha controles para falha parcial, repetição, concorrência, dependências instáveis ou sobrecarga conforme o risco do fluxo."
metadata:
  archetype: high-risk
  version: "2.0.0"
  status: active
---

# Backend Resilience by Design

## Objetivo

Manter o contrato, a consistência dos dados e a capacidade de recuperação do backend nos cenários de falha que importam para o fluxo.

## Use this skill when

- Implementar ou revisar um fluxo que pode ser repetido, concorrer, falhar parcialmente ou sobrecarregar uma dependência.
- Definir limites de carga, comportamento de cache ou recuperação para dados, serviços, jobs ou APIs.

## Do not use this skill when

- O trabalho é só localizar a causa de um bug. Use [systematic-debugging](../systematic-debugging/SKILL.md).
- A tarefa é mecânica ou trata apenas de deploy. Para garantias específicas de Better Auth ou ledger de créditos, comece pela skill de domínio. Use esta skill quando o fluxo também tiver riscos entre serviços ou camadas.

## Invariants

- Confira autorização e escopo do recurso antes de ler ou devolver dados protegidos e antes de efeitos persistentes ou externos. Aplique a mesma validação ao devolver o resultado de uma operação repetida.
- Preserve as regras de integridade sob concorrência e repetição. Para falhas parciais, defina rollback do estado local ou reconciliação dos efeitos já confirmados.
- Valide deterministicamente as garantias críticas atingidas pela mudança, incluindo limites de espera, retries e recuperação quando se aplicarem.

## Output contracts

Registre o cenário de falha, a garantia esperada, o controle escolhido e a evidência do que acontece quando a falha ocorre.

## Procedure

### 1. Escolher a garantia

- Identifique os limites do fluxo, o efeito que pode ser repetido e o que precisa continuar verdadeiro em caso de falha. Defina o resultado esperado para o usuário ou operador.
- Reaproveite controles do projeto e aplique o menor que atende à garantia. Use [controles por cenário](references/controls.md) quando precisar decidir entre alternativas.

### 2. Exercitar a falha relevante

- Verifique pelo ponto de entrada do fluxo. Conforme a mudança, simule concorrência, uma requisição repetida, timeout com resultado incerto, indisponibilidade ou carga acima do limite.
- Observe resposta, estado persistido, efeitos externos e capacidade de recuperação. Em teste, use relógio, dependência controlada ou integração real conforme a garantia. Encaminhe à [verificação final](../verification-before-completion/SKILL.md) a evidência já obtida e as lacunas.

## Pitfalls

- Um timeout pode ocorrer depois de o provedor confirmar o efeito. Repita com a mesma identidade se o provedor garantir deduplicação. Caso contrário, reconcilie antes do reenvio e confirme que repetir é seguro. Se o resultado continuar incerto, mantenha a operação pendente para recuperação.
- Aumentar retries em várias camadas ou manter uma chamada remota lenta dentro de uma transação pode ampliar a falha.
- Mensagens e logs devem permitir diagnóstico com identificadores e contexto seguro. Preserve credenciais e dados sensíveis.

## Verification

- Os controles correspondem aos riscos observados e preservam o escopo de autorização.
- O teste ou a verificação observou o estado após a falha, incluindo recuperação ou limitação conhecida.
