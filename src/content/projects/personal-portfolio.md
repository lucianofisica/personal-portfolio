---
title: Personal Portfolio
description: Portfólio estático em Astro que reúne trajetória científica, currículo, perfis profissionais e estudos de caso técnicos.
category: Engenharia de Software
technologies:
  - Astro
  - TypeScript
  - CSS nativo
  - Markdown
  - Content Collections
  - Git e GitHub
status: Em desenvolvimento
order: 5
repository: https://github.com/lucianofisica/personal-portfolio
---

## Contexto e autoria

Luciano Júnior criou o portfólio para reunir uma trajetória em Física e Computação Científica, formação em Engenharia de Software e projetos de dados e automação. Ele define o escopo, documenta decisões e valida entregas. A IA auxilia no desenvolvimento, na revisão e na documentação.

## Implementado

- Perfil profissional, narrativa pessoal, três fotografias aprovadas, experiências profissionais e científicas, formação e perfis acadêmicos e profissionais.
- Currículo em HTML, impressão em A4 e downloads das versões compacta e completa aprovadas. A página Contato e a Central de links concentram os canais de comunicação.
- Catálogo com cinco estudos de caso e três projetos em destaque. O conteúdo fica em Markdown, e a Astro Content Collection valida metadados como título, categoria, ordem e status.
- Navegação responsiva com HTML semântico, foco visível e temas Claro, Escuro e Sistema. A preferência de tema fica no navegador. O Design System aplica tokens de cor, tipografia e espaçamento aos componentes compartilhados.

## Arquitetura e decisões

Astro gera as páginas no build e TypeScript em modo estrito verifica os contratos entre os componentes. Cada estudo de caso tem uma URL derivada do nome do arquivo. Título, posição editorial e repositório podem mudar nos metadados sem alterar a rota. A Home, o catálogo e o currículo consultam a mesma coleção.

O build usa CSS nativo e gera variantes responsivas das fotografias. A arquitetura é estática e o catálogo usa conteúdo local, por isso sua renderização independe de uma consulta externa ao GitHub.

## Evidências de validação

Na finalização da Fase 3B, a checagem de tipos e o build passaram. Foram verificadas 48 combinações de rota e largura de 320 a 1920 px, a navegação por teclado, os três temas, o download dos dois PDFs e a impressão em A4. As verificações e decisões de cada fase ficam na documentação de engenharia do repositório.

## Limitações e próximos passos

O código está no GitHub e o domínio oficial definido é `lucianojrbjunior.dev.br`. A publicação do site, incluindo Cloudflare, DNS, HTTPS em produção e CI/CD, está planejada. A página acadêmica, integração com a API do GitHub, dashboards, internacionalização, blog, laboratório computacional e simulações interativas são etapas futuras.
