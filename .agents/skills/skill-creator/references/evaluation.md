# Avaliação de skills

Use os casos existentes em `code-ia-sota-cli/evals/` na fonte do scaffold. A avaliação tem três perguntas.

| Pergunta | Evidência |
| --- | --- |
| O cliente encontra a skill? | Frontmatter válido, nome e pasta coerentes, referências resolvidas e requisitos disponíveis. |
| A skill aciona na hora certa? | Execução sem mencionar a skill, em contexto limpo, com um pedido direto, um indireto e um negativo semelhante. Use o registro de ferramentas ou carregamento como evidência. |
| A skill melhora o resultado? | Saída avaliada por critérios observáveis, por exemplo teste, artefato válido, decisão sustentada ou operação concluída dentro da autorização. |

Para uma mudança de comportamento, compare a versão atual com a anterior ou com a execução sem skill. Mantenha modelo, cliente, prompt, dados de entrada e permissões comparáveis. Avalie cada execução em contexto independente. Registre falhas de ativação, resultado, efeitos fora do escopo e custo de contexto quando houver medição.

No CLI do harness:

- `npm run validate:harness` verifica estrutura e contratos locais.
- `npm run eval:validate` verifica cobertura e formato dos casos.
- `npm run eval:score -- observation.json` calcula métricas a partir de observações registradas. Use `code-ia-sota-cli/evals/observation.schema.json` para o formato.
- `npm run eval:catalog --silent` gera o snapshot de catálogo. Atualize `code-ia-sota-cli/evals/baselines/repository.json` quando a mudança alterar o conteúdo medido.

Uma checagem de catálogo ou casos não mede o comportamento de um modelo. Quando o cliente pretendido não puder ser exercitado, relate quais checks rodaram e qual comportamento ficou aberto.

[Acionamento de skills](https://agentskills.io/skill-creation/optimizing-descriptions) · [Avaliação da saída](https://agentskills.io/skill-creation/evaluating-skills)
