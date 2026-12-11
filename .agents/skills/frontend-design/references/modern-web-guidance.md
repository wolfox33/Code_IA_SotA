# Modern Web Guidance

Consulte para decisões de HTML, CSS e APIs do navegador quando houver dúvida sobre a primitiva adequada, alternativas, suporte ou fallback. Exemplos incluem um componente que se adapta ao espaço disponível, um diálogo acessível ou um campo que cresce com o conteúdo.

1. Procure pelo comportamento desejado no [catálogo oficial](https://developer.chrome.com/docs/modern-web-guidance/guides) ou pelo CLI. Abra o guia mais específico e amplie a leitura apenas se uma decisão continuar em aberto.
2. Confira o suporte declarado em `.agents/project/context.md` ou na especificação que ele indicar. Em projetos sem alvo declarado, use [Baseline Widely available](https://web.dev/baseline) como ponto de partida. Considere separadamente WebViews ou outros ambientes que o produto precisa atender.
3. Aplique o guia ao framework e aos componentes do projeto. Se o recurso não cobrir o alvo, escolha uma alternativa compatível ou use melhoria progressiva com fallback que preserve a ação, a semântica e a interação por teclado. Considere a complexidade do fallback antes de introduzir uma dependência.
4. Verifique a solução e o fallback aplicável. Quando a consulta influenciar a implementação, indique o guia usado e a decisão de compatibilidade no resumo.

## Consulta por CLI

O CLI requer Node.js 22 ou superior. Use `npx.cmd` no Windows quando o PowerShell bloquear o shim `npx.ps1`. Use uma versão explícita do pacote no lugar de `latest` ao comparar resultados de forma reproduzível.

```sh
npx --yes modern-web-guidance@latest search "component layout based on container width" --telemetry=false
npx --yes modern-web-guidance@latest retrieve "size-aware-styling" --telemetry=false
```

Se o retorno apontar para um arquivo temporário, leia o guia nesse arquivo. Quando o CLI estiver indisponível, consulte o catálogo oficial. Para uma modernização ampla de código de aplicação, consulte o [fluxo de inventário](https://developer.chrome.com/docs/modern-web-guidance/modernization-workflow) e revise os achados de `legacy-scan` caso a caso.

[Documentação do CLI](https://developer.chrome.com/docs/modern-web-guidance/get-started) · [Telemetria](https://github.com/GoogleChrome/modern-web-guidance#telemetry--privacy)
