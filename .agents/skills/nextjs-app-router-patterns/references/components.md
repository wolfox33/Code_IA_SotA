# Componentes e boundaries do App Router

- Use Server Components para renderização e acesso a dados no servidor. Passe ao cliente somente a projeção serializável que a interface precisa consumir.
- A diretiva `'use client'` define a fronteira do bundle cliente. Mantenha a fronteira perto dos componentes que precisam de estado, eventos ou APIs do navegador. Execute acessos ao DOM em eventos ou efeitos compatíveis com a hidratação.
- Para compor conteúdo de servidor dentro de um componente cliente, monte o conteúdo no pai servidor e passe-o por `children` ou outra prop.
- Modele erros de validação e outras falhas esperadas como resultados que a interface pode apresentar. Defina `error.tsx` como Client Component com `'use client'`. Para falhas inesperadas, mostre uma mensagem segura e ofereça recuperação quando a operação puder ser repetida. Use o contrato do boundary da versão instalada para implementar a recuperação.
- O boundary de um segmento cobre seus filhos. Verifique a hierarquia quando a falha vier do layout do próprio segmento ou do layout raiz.

[Server e Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) · [Convenção de error.tsx](https://nextjs.org/docs/app/api-reference/file-conventions/error)
