# Cache de conversas

Para cache de dados e invalidação no servidor, use a [referência de cache do App Router](../../../nextjs-app-router-patterns/references/caching.md).

Quando o projeto usar TanStack Query:

- Use chaves que identifiquem a conversa e seu escopo. Remova ou isole o cache privado quando mudar a sessão ou o workspace.
- Defina `staleTime` conforme o frescor que o fluxo exige. Em v5, `gcTime` controla quanto tempo uma consulta inativa fica em memória.
- Reconcile eventos recebidos na query correspondente. Após uma mutação, confirme que a lista e a conversa aberta convergem para os dados persistidos.

[Migração para TanStack Query v5](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5)
