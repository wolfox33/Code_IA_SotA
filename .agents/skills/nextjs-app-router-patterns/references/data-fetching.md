# Leitura de dados e streaming

- Leia dados no servidor a partir da camada de acesso ou da origem já usada pelo projeto. Um Server Component pode chamar essa camada diretamente, sem passar pelo Route Handler da própria aplicação.
- Inicie leituras independentes em paralelo quando precisarem estar juntas no resultado. Use leituras sequenciais quando uma consulta depender do resultado anterior.
- Posicione `Suspense` perto do trecho que espera dados se o resto da tela puder ser útil antes de ele terminar. Use `loading.tsx` quando o fallback fizer sentido para o segmento. Reserve espaço coerente com o conteúdo final.
- Decida frescor, escopo e invalidação em [cache e invalidação](caching.md).

[Leitura de dados](https://nextjs.org/docs/app/getting-started/fetching-data) · [Convenção de loading.tsx](https://nextjs.org/docs/app/api-reference/file-conventions/loading)
