# Route Handlers

- Use `route.ts` para um contrato HTTP consumido por clientes, webhooks, integrações ou outras respostas que precisem de uma rota HTTP.
- Valide método, parâmetros e payload conforme o contrato e trate erros de parsing com o status apropriado. No App Router de Next.js 15 ou posterior, aguarde `context.params` antes de ler parâmetros de rota.
- Para rotas privadas, derive a identidade e o escopo da sessão. Aplique a autorização ao recurso em leituras e mutações. Encaminhe à lógica de domínio a entrada validada.
- Retorne tipos e status coerentes com o contrato. Verifique a resposta em caso de sucesso, entrada inválida, recurso ausente e acesso indevido quando aplicável.
- Confira o comportamento de cache da versão instalada e use o [guia de invalidação](caching.md) quando o handler alterar dados em cache.

[Referência de Route Handlers](https://nextjs.org/docs/app/api-reference/file-conventions/route)
