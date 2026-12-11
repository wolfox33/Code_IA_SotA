# Server Actions

- Use a ação para uma mutação iniciada pela interface. Para arquivos de ações importados por componentes cliente, declare `'use server'` no módulo. Use `<form action={...}>` para envios de formulário quando o contrato permitir.
- Trate a ação como ponto de entrada do servidor. Valide campos de `FormData` ou argumentos da chamada. Em fluxos privados, confirme sessão e permissão e derive usuário e tenant do contexto autenticado.
- Reuse a operação de domínio. Devolva resultados serializáveis para falhas esperadas e trate o estado pendente da interface conforme o fluxo.
- Após confirmar a gravação, aplique [a invalidação adequada](caching.md). Verifique a atualização pelo caminho que o usuário percorre após o envio.

[Server Actions e mutações](https://nextjs.org/docs/app/getting-started/mutating-data) · [Tratamento de erros](https://nextjs.org/docs/app/getting-started/error-handling)
