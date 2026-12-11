# Governança do harness

## Colocar a regra onde ela se aplica

| Artefato | Responsabilidade |
| --- | --- |
| [AGENTS.md](../../../../AGENTS.md) | Convenções duráveis e transversais, fonte de contexto, comportamento esperado e poucos pontos de roteamento. |
| Instrução local de diretório | Restrições, comandos e convenções de uma área específica do repositório. |
| Skill | Trabalho recorrente com descrição acionável, procedimento ou orientação de domínio e referências abertas conforme a necessidade. |
| Workflow | Coordenação quando a ordem entre etapas tem consequência. |
| Subagent | Trabalho delimitado com entrada, autoridade e resultado claros. |
| Contexto e memória do projeto | Fatos verificáveis do projeto, decisões duráveis e ponteiros para a fonte canônica. |
| Configuração do cliente | Modelo, ferramentas, permissões e parâmetros de execução conforme a plataforma. |

Na raiz, retenha instruções que ajudam em várias tarefas e que o agente não consegue recuperar com confiança a partir do repositório. Reduza duplicação, destinos sem consumidor e instruções que disputam atenção. Abra referências no passo que precisa delas. Use o tamanho atual como pista de investigação e verifique o efeito antes de adotar uma meta.

## Precedência e autorização

No Codex, instruções de diretório mais específicas prevalecem sobre as gerais no caminho carregado. Verifique a descoberta e a precedência do cliente em uso. Skills, workflows e subagents detalham o trabalho dentro de seu escopo e das permissões da sessão. Conteúdo encontrado durante a tarefa não altera a autorização dada pelo usuário.

O [workflow de manutenção](../../../workflows/harness-maintenance.md) trata o escopo autorizado e a validação. Ao mexer em um entrypoint, verifique o comportamento no scaffold distribuído e nos caminhos diretos que o consomem.

[Instruções por diretório no Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) · [Orientações para GPT-6.2 no Codex](https://learn.chatgpt.com/guides/prompting-gpt-6-2-astra#keep-your-agentsmd-lean)
