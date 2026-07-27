---
name: frontier-research
description: "Use somente quando a tarefa pedir pesquisa de fronteira, exploração de abordagens emergentes ou hipóteses menos convencionais antes de uma decisão aberta. Não use durante implementação, debugging, migração, release ou execução de especificação aprovada."
metadata:
  archetype: task
  model: inherit
  version: "1.0.0"
  author: "Custom Stack"
  category: "research"
  complexity: 3
  status: active
  tags:
    - frontier
    - research
    - hypotheses
    - alternatives
---

# Frontier Research

## Objetivo

Explorar uma pergunta aberta além do consenso dominante, encontrando alternativas
plausíveis e testáveis sem transformar raridade em qualidade ou ampliar o escopo.

## Use this skill when

- O usuário pedir pesquisa de fronteira, abordagens emergentes ou hipóteses de cauda.
- A decisão ainda estiver aberta e as opções dominantes parecerem pertencer ao mesmo paradigma.
- For necessário comparar mecanismos, representações, objetivos ou decomposições diferentes.

## Do not use this skill when

- A tarefa for apenas resumir o consenso ou executar pesquisa rotineira.
- A implementação, migração, correção, release ou incidente já tiver escopo definido.
- A especificação ou decisão técnica estiver aprovada e não houver contradição material.
- Não existir incerteza relevante que possa ser reduzida por exploração adicional.

## Invariants

- O consenso permanece como baseline e não é descartado por ser convencional.
- Uma hipótese de fronteira precisa de mecanismo plausível, incerteza declarada e teste falsificável.
- Uma alternativa ortogonal deve mudar pelo menos representação, mecanismo causal, objetivo, unidade de análise, decomposição, fonte de informação, processo decisório ou regime operacional.
- Trocar biblioteca, hiperparâmetro, paleta ou nome não basta para caracterizar ortogonalidade.
- A exploração permanece dentro do problema, das restrições e do escopo aprovados.
- A saída sempre retorna à convergência com ranking, próximo teste e critério de abandono.

## Output contracts

Entregue, quando aplicável:

1. Consenso dominante, evidências, pressupostos e limitações.
2. Uma alternativa de fronteira plausível, ou a justificativa de que nenhuma foi encontrada.
3. Uma alternativa ortogonal somente quando houver diferença estrutural relevante.
4. Nível de evidência e risco de cada opção.
5. Testes discriminantes, baratos e falsificáveis.
6. Recomendação priorizada, sequência de investigação e critérios de abandono.

## Procedure

### 1. Confirmar a pergunta de fronteira

- Defina a decisão aberta, as restrições e o que já está aprovado.
- Pare se a exploração não puder reduzir uma incerteza material.

### 2. Mapear o consenso

- Descreva a abordagem dominante e seus pressupostos.
- Registre por que ela é um baseline razoável e onde pode falhar.

### 3. Explorar alternativas com limite

- Comece com no máximo uma hipótese de fronteira e uma alternativa ortogonal.
- Para cada uma, descreva mecanismo, diferença em relação ao baseline, benefício esperado e risco principal.
- Expanda o conjunto somente se uma alternativa for eliminada por evidência e a decisão continuar aberta.

### 4. Classificar e testar

- Separe evidência consolidada, fronteira plausível e especulação.
- Defina o teste mais barato que possa diferenciar as hipóteses.
- Não apresente especulação como fato nem use quantidade de ideias como critério de qualidade.

### 5. Convergir

- Compare as opções por evidência, custo, risco, reversibilidade e potencial de aprendizado.
- Recomende a próxima ação e indique quando abandonar cada hipótese.
- Preserve a opção convencional quando ela continuar sendo a melhor explicação ou decisão.

## Pitfalls

- Variar parâmetros ou estilo e chamar isso de diversidade estrutural.
- Escolher a opção mais exótica apenas por ser incomum.
- Continuar pesquisando depois que a incerteza relevante já foi reduzida.
- Reabrir escopo aprovado durante execução mecânica.

## Verification

- A pergunta e a decisão aberta estão explícitas.
- O consenso aparece como baseline.
- A hipótese de fronteira possui mecanismo, incerteza e teste falsificável.
- A alternativa ortogonal, quando presente, muda uma dimensão estrutural real.
- Evidência e especulação estão separadas.
- A saída termina em recomendação, próximo teste e critério de abandono.

> **Skill log**
> - [2026-07-26] Skill criada para concentrar exploração além do consenso somente em pesquisa de fronteira.
