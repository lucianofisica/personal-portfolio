---
title: Personal Portfolio
description: Portfólio profissional e acadêmico desenvolvido com Astro para reunir projetos, trajetória e produção científica em um site estático.
category: Engenharia de Software
technologies:
  - Astro
  - TypeScript
  - CSS
  - Markdown
status: Em desenvolvimento
featured: true
repository: https://github.com/lucianofisica/personal-portfolio
---

## Motivação e objetivos

O projeto surgiu da necessidade de reunir em um só lugar uma trajetória em Física e Computação Científica, os estudos em Engenharia de Software e projetos relacionados a Dados. O próprio desenvolvimento do site serve para praticar modelagem de conteúdo, acessibilidade e validação de entregas.

## Requisitos do MVP

- Interface responsiva em português do Brasil, com navegação por teclado e temas Claro, Escuro e Sistema.
- Home, trajetória, catálogo, estudos de caso, currículo em HTML e canais profissionais de contato.
- Cadastro de novos projetos a partir de arquivos de conteúdo.

## Arquitetura e implementação

Astro gera as páginas no build. TypeScript com modo estrito verifica os contratos dos componentes. Os estudos de caso ficam em Markdown, com metadados validados por uma coleção de conteúdo. Cada entrada gera uma página individual, identificada pelo nome do arquivo. O site usa HTML semântico e CSS nativo.

O Design System define cores, tipografia, espaçamentos e foco por meio de tokens. O layout flexível atende a telas estreitas e largas. O seletor de tema salva a escolha no navegador, e o modo Sistema acompanha a preferência do dispositivo.

## Processo de desenvolvimento

Luciano define o escopo, fornece o conteúdo e valida as entregas. O ChatGPT auxilia na análise técnica e o Codex implementa, testa e documenta as mudanças. As decisões e os resultados são registrados a cada fase.

## Verificações

A fundação passou pela checagem de tipos e pelo build. O Design System foi inspecionado no Edge nas larguras de 320, 375, 768, 1024, 1440 e 1920 px, com verificação de foco pelo teclado, persistência dos temas e adaptação ao modo Sistema.

## Limitações e próximos passos

O catálogo começa com este estudo de caso e o currículo contém as informações já confirmadas. As próximas etapas ampliam o perfil profissional e acadêmico e acrescentam recursos de interatividade. A internacionalização, a hospedagem e o pipeline de CI/CD fazem parte do planejamento.
