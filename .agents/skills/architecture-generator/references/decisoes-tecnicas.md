# Decisões de tecnologia e módulos

## Tecnologia

- Compare as alternativas viáveis pelo ambiente real, manutenção, compatibilidade, custo de migração e capacidade de verificação. Descubra versões e requisitos no lockfile, runtime e documentação oficial quando a decisão depender deles.
- Para uma ferramenta local, comece pela estrutura que o projeto consegue executar e testar hoje. Acrescente processo, serviços ou armazenamento separado quando houver uma necessidade concreta.
- Registre o requisito decisivo, a alternativa escolhida, a concessão feita e o sinal que justificaria rever a escolha. Use um ADR apenas quando fizer parte do projeto ou quando o histórico da decisão precisar persistir.

## Fronteiras e vertical slices

- Agrupe comportamento que muda junto e mantenha regra de negócio, acesso aos dados e interface no menor escopo coerente. Reuse as convenções do repositório.
- Quando houver módulos independentes, defina quem controla o estado e por qual interface outros módulos o usam. Mantenha mutações e invariantes sob a responsabilidade do módulo dono dos dados.
- Vertical slices são uma opção quando organizar por fluxo facilita a manutenção. Compartilhe infraestrutura ou lógica estável com consumidores reais. Use testes ou regras de dependência quando houver um contrato de isolamento verificável.
