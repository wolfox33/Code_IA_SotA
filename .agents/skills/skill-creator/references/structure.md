# Estrutura local das skills

Mantenha o `SKILL.md` com objetivo, uso, não uso, contrato de saída e verificação. Declare `metadata.archetype` conforme o trabalho que a skill faz:

| Arquétipo | Contrato local |
| --- | --- |
| `reference` | Conhecimento e decisões verificáveis. Procedimento é opcional. |
| `task` | Fluxo executável com os passos e resultados observáveis. Use subtítulos numerados ou listas em `Procedure`. |
| `high-risk` | Contrato de tarefa com invariantes, riscos, autorização, reconciliação ou rollback e validação determinística. |

Skills sem arquétipo seguem o contrato legado do validador. O [padrão Agent Skills](https://agentskills.io/specification) define o formato interoperável. O validador deste harness acrescenta os contratos da tabela.

Deixe no corpo principal o mínimo para decidir e executar. Vincule diretamente em `SKILL.md` as referências, scripts e exemplos necessários em cada passo. Use `references/` para detalhes sob demanda, `assets/` para arquivos usados na entrega e `scripts/` para operações que ganham confiabilidade com execução determinística. Preserve caminhos que outro fluxo já consome.

Ao revisar o texto, retire instruções inferíveis a partir do código e duplicatas da política global. Use exemplos e formatos detalhados quando ajudarem a resolver uma decisão difícil ou reproduzir um resultado. [Boas práticas de autoria](https://agentskills.io/skill-creation/best-practices)
