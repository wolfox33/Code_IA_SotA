# Controles por cenário

| Risco no fluxo | Controle a considerar | Evidência |
| --- | --- | --- |
| Duas operações disputam o mesmo estado | Use transação, constraint de integridade, atualização condicional ou locking conforme a garantia. | Escritas concorrentes preservam a invariante e retornam resultado coerente. |
| Uma operação pode ser reenviada | Use deduplicação persistente no escopo da operação, identidade e recurso conforme o contrato. Reavalie a autorização antes de devolver o resultado armazenado. Trate reuso incompatível da chave conforme o contrato. | Duas solicitações equivalentes causam um único efeito, inclusive se chegarem juntas. Um usuário sem acesso atual ao recurso não recebe o resultado armazenado. |
| Há efeito externo e gravação local | Defina os estados intermediários e como retomar, compensar ou reconciliar. Mantenha transações curtas. Use a identidade estável da operação se o provedor oferecer deduplicação. | Após interrupção entre etapas, o fluxo recupera estado conhecido sem repetir efeitos. |
| A dependência pode atrasar ou falhar | Delimite o orçamento total e cada tentativa. Faça retry limitado em uma camada para falhas transitórias quando repetir for seguro. Use backoff com jitter quando houver risco de sincronização. | O tempo e as tentativas ficam dentro dos limites e a falha é comunicada ou degradada conforme o contrato. |
| Tráfego ou consultas podem exceder capacidade | Valide entradas na borda, limite payload e lote. Para endpoints sensíveis ou caros, aplique limite de tráfego adequado. Para listagens grandes, use paginação com ordenação estável e índices compatíveis. | Entradas no limite e acima dele têm resposta previsível e consumo limitado. |
| Há leitura cara ou problema em cascata | Use cache com escopo, frescor e invalidação definidos. Considere degradação ou circuit breaker quando uma dependência ameaçar recursos compartilhados. | Verifique invalidação, isolamento e comportamento durante falha e recuperação. |
| A falha seria difícil de investigar | Use logs e métricas já existentes com identificadores de correlação. Distinga falhas externas e internas. Defina o que deve afetar health checks quando o fluxo depender deles. | A origem da falha fica rastreável sem expor tokens, credenciais ou payloads sensíveis. |

[Timeouts, retries e jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) · [APIs idempotentes](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
