# Retrospectiva da Sprint 1

## Contexto da Sprint

A Sprint 1 consolidou a base funcional do projeto FarmaciaPI. Pelo histórico do repositório, a maior parte da entrega inicial foi concentrada no primeiro marco do projeto, com uma melhoria pontual em seguida para o fluxo de chat. O foco prático da sprint foi tirar o produto do zero e chegar a um MVP navegável, com jornada principal de compra e estrutura mínima de backend.

## Objetivo percebido da Sprint 1

Entregar uma primeira versão utilizável da farmácia online, cobrindo:

- catálogo e navegação de produtos;
- carrinho e checkout;
- autenticação básica do cliente;
- registro e consulta de pedidos;
- avaliações;
- suporte via chat;
- base de persistência com Prisma.

## O que foi entregue

Ao final da sprint, o projeto já possuía:

- aplicação Nuxt estruturada com páginas, componentes e composables principais;
- catálogo com listagem de produtos e página de detalhes;
- carrinho com persistência local;
- checkout e confirmação de compra;
- telas de login, cadastro, perfil e histórico de pedidos;
- endpoints iniciais para autenticação, pedidos, avaliações e chat;
- esquema inicial do banco com Prisma;
- documentação básica de uso e setup.

## O que funcionou bem

- A sprint teve alta capacidade de execução e saiu com um MVP amplo em pouco tempo.
- A equipe conseguiu integrar frontend e backend desde o início, evitando uma entrega apenas visual.
- A arquitetura foi organizada em componentes e composables, o que facilita evolução posterior.
- O sistema já nasceu com uma proposta de experiência completa do cliente, não apenas com a vitrine de produtos.
- Houve preocupação com documentação inicial, o que reduz barreiras para demonstração e continuidade.

## O que não funcionou tão bem

- A maior parte da entrega apareceu concentrada em um commit inicial muito grande, o que reduz rastreabilidade, dificulta revisão e esconde a evolução real da sprint.
- O escopo da Sprint 1 foi amplo demais para um primeiro ciclo: catálogo, compra, autenticação, pedidos, avaliações e chat entraram quase ao mesmo tempo.
- A documentação funcional não ficou totalmente alinhada com o produto entregue. Em alguns pontos, o README trata funcionalidades já existentes como melhorias futuras.
- Não há evidência clara de testes automatizados ou validações formais da entrega, o que aumenta risco de regressão.
- O incremento foi funcional, mas com baixa granularidade de acompanhamento, o que dificulta medir com precisão o que foi concluído por história ou tarefa.

## Principais aprendizados

- A equipe consegue entregar rápido quando o escopo está tecnicamente dominado.
- Velocidade sem quebra adequada de tarefas compromete visibilidade e controle do processo.
- Documentação precisa ser atualizada no mesmo ritmo da implementação para não gerar ruído na apresentação do projeto.
- Para próximas sprints, vale separar melhor o que é MVP do cliente e o que é funcionalidade complementar.

## Ações de melhoria para a próxima sprint

- Quebrar as entregas em commits menores e vinculados a histórias específicas.
- Definir um objetivo de sprint mais restrito e mensurável.
- Revisar README e guia de uso ao final de cada incremento.
- Incluir pelo menos validações mínimas para fluxos críticos, como login, checkout e criação de pedido.
- Registrar critérios de pronto para evitar funcionalidades entregues sem evidência objetiva de validação.

## Síntese final

A Sprint 1 foi positiva porque colocou o projeto em um patamar funcional logo no início. O principal mérito foi transformar rapidamente a ideia em um sistema navegável, com fluxo de compra e serviços básicos já conectados. O principal ponto de atenção foi o excesso de escopo e a baixa rastreabilidade da execução. Em resumo, foi uma sprint forte em entrega técnica, mas que ainda precisa amadurecer em processo, validação e organização incremental.
