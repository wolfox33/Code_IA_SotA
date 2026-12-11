# Verificação de acessibilidade

Use os critérios aplicáveis da [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) e os requisitos do produto. Faça as verificações no fluxo alterado.

- **Semântica e nomes.** Use elementos nativos para ações, navegação e campos. Confira nomes acessíveis, rótulos associados, títulos, ordem de leitura e texto alternativo conforme a função do conteúdo. Adicione ARIA para a informação que a semântica nativa e o componente ainda não expressam.
- **Teclado e foco.** Percorra o fluxo com teclado. Confira ordem e visibilidade do foco, seu destino ao abrir e fechar overlays e o acesso a informações oferecidas pelo hover. Use as interações previstas para cada controle.
- **Formulários e estados.** Associe instruções e erros ao campo. Verifique se o erro indica como corrigir a entrada, se o estado independe apenas de cor e se atualizações importantes são anunciadas quando o foco não muda.
- **Contraste.** Confira texto comum a 4,5:1 e texto grande a 3:1 conforme o critério aplicável. Verifique separadamente o contraste de componentes e estados visuais cobertos pelo critério de contraste não textual. [Contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste não textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- **Reflow e movimento.** Para conteúdo com rolagem vertical, verifique o equivalente a 320 CSS px sem perda de conteúdo ou ação, observadas as exceções do critério. Confira zoom, texto maior e a preferência de movimento reduzido nos efeitos alterados. [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
