# Frontmatter de Agent Skills

Use YAML delimitado por `---` no início de `SKILL.md`. O [padrão Agent Skills](https://agentskills.io/specification) é a referência para campos e limites.

- `name` coincide com a pasta. Use 1 a 64 caracteres, em minúsculas ASCII, números e hífens simples entre segmentos.
- `description` é texto de 1 a 1024 caracteres. Diga o que a skill faz e quando usar. Coloque a parte que distingue o gatilho no começo, pois o catálogo pode encurtar descrições. Teste termos do usuário e pedidos próximos que exigem outra skill.
- Use YAML válido. Neste harness, prefira campos simples e deixe a descrição em uma linha para compatibilidade com o parser local. Aspas são úteis quando necessárias para preservar o valor como texto.
- `metadata`, quando declarado, usa chaves e valores textuais. `metadata.archetype` faz parte do [contrato local](structure.md). Preserve metadados que tenham consumidor conhecido.
- Declare `compatibility` só para requisitos específicos de ambiente. Quando o Codex precisar de dependências ou opções próprias de descoberta e interface, mantenha o [agents/openai.yaml](https://learn.chatgpt.com/docs/build-skills) alinhado com a skill.

Confira como o cliente carrega a skill e compare o valor interpretado com o pretendido. [Diretrizes de descrição](https://agentskills.io/skill-creation/optimizing-descriptions)
