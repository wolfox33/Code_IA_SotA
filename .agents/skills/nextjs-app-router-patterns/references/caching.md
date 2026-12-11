# Cache e invalidação no App Router

1. Confira a versão de Next.js, a configuração de Cache Components e se a leitura usa `fetch`, ORM ou outra fonte. Preserve a semântica existente ao corrigir uma rota.
2. Defina frescor, escopo e chave antes de armazenar dados. Dados privados exigem autorização na leitura e isolamento por usuário ou tenant quando armazenados. Deixe a leitura fora de cache compartilhado quando esse escopo não estiver garantido.
3. Escolha a API do modelo em uso. Em Next.js 16 com Cache Components, avalie `'use cache'`, `cacheLife` e `cacheTag` para dados apropriados. Preserve a estratégia de `fetch` ou `unstable_cache` usada pelo projeto quando a mudança não exigir migração.
4. Invalide depois da gravação bem-sucedida. Em Next.js 16, escolha conforme a garantia esperada:

| Garantia | API |
| --- | --- |
| Quem gravou precisa ler o valor novo na sequência. | `updateTag(tag)` em uma Server Action. |
| Dados referenciados pela tag podem ser servidos temporariamente enquanto são atualizados. | `revalidateTag(tag, 'max')` em Server Actions ou Route Handlers. |
| Um Route Handler precisa expirar a tag imediatamente. | `revalidateTag(tag, { expire: 0 })`. |
| A invalidação é específica de página ou layout. | `revalidatePath(path)` com o caminho correspondente. |

Associe a tag à leitura antes de invalidá-la. Verifique a leitura após a gravação pelo fluxo real e confira o isolamento quando houver autenticação. Consulte a referência da versão instalada para compatibilidade.

[Cache Components](https://nextjs.org/docs/app/api-reference/directives/use-cache) · [Fetch](https://nextjs.org/docs/app/api-reference/functions/fetch) · [updateTag](https://nextjs.org/docs/app/api-reference/functions/updateTag) · [revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag) · [revalidatePath](https://nextjs.org/docs/app/api-reference/functions/revalidatePath)
