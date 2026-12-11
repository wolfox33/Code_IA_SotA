---
name: nextjs-app-router-patterns
description: "Use quando a tarefa alterar implementação Next.js App Router: Server/Client Components, Server Actions, Route Handlers, cache/revalidation, streaming/Suspense, loading/error boundaries ou data fetching."
metadata:
  archetype: task
  model: inherit
  version: "2.0.0"
  author: "Custom Stack"
  category: "development"
  complexity: 5
  status: active
  tags:
    - nextjs
    - react
    - server-components
    - app-router
    - streaming
    - suspense
---

# Next.js App Router Patterns

## Objetivo

Alterar rotas e fluxos no App Router preservando os contratos de renderização, dados e cache da versão instalada.

## Use this skill when

- Decidir limites entre servidor e cliente em rotas ou layouts.
- Alterar leitura de dados, Server Actions, Route Handlers ou invalidação de cache.
- Ajustar streaming, loading, recuperação de erro ou hidratação.

## Do not use this skill when

- O projeto usa Pages Router ou outro framework.
- A tarefa é de composição visual ou comportamento de interface. Use `frontend-design` para esse aspecto.

## Output contracts

- Fronteira servidor/cliente e contrato de entrada e saída adequados ao fluxo alterado.
- Política de dados e atualização explícita para as leituras ou mutações afetadas.
- Estados de carregamento e recuperação proporcionais às esperas e falhas do fluxo.

## Procedure

### 1. Confirmar o ambiente e a fronteira

- Confira a versão instalada de Next.js e as opções relevantes em `next.config.*`, em especial Cache Components. Preserve o modelo em uso ao corrigir uma rota.
- Mantenha o acesso a dados privados e credenciais no servidor. Envie ao cliente apenas os dados autorizados que a interface usa. Isole estado interativo, eventos e APIs do navegador na menor fronteira cliente que resolva o fluxo.

### 2. Definir leitura e mutação

- Escolha Server Action para uma mutação ligada à interface e Route Handler quando houver um contrato HTTP. Use a lógica de domínio existente. Valide entradas e a autorização aplicável na fronteira.
- Defina quando a próxima leitura deve observar uma mudança. Use a referência de cache para escolher a invalidação conforme a versão, o escopo dos dados e a tolerância a conteúdo antigo.

### 3. Tratar espera e falhas

- Use Suspense ou `loading.tsx` quando o dado em espera puder ser isolado. Modele falhas esperadas como resultados do fluxo e use `error.tsx` para recuperação de erros inesperados por segmento.

## Verification

- A rota ou ação foi exercitada por seu ponto de entrada normal.
- Fronteiras servidor/cliente e estados de espera e erro afetados foram conferidos.
- Entradas inválidas e acesso indevido são tratados quando há mudança de contrato.
- A atualização aparece para o usuário no momento esperado. Dados privados mantêm o escopo de usuário ou tenant.
- Tipos, opções e assinaturas correspondem à versão do Next.js usada no projeto.

## References

- [Componentes e boundaries](references/components.md)
- [Leitura de dados e streaming](references/data-fetching.md)
- [Server Actions](references/server-actions.md)
- [Route Handlers](references/route-handlers.md)
- [Cache e invalidação](references/caching.md)
- [Modern Web Guidance](../frontend-design/references/modern-web-guidance.md) para decisões que dependem do navegador.
