---
title: Tio Lu PhD
description: Plataforma educacional gratuita de Física com catálogo de exercícios, notação matemática, fórum moderado e colaboração editorial.
category: Engenharia de Software
secondaryCategory: Tecnologia Educacional
technologies:
  - Python 3.13
  - FastAPI
  - PostgreSQL
  - HTMX
  - Jinja2
  - Tailwind CSS
  - MathJax
  - SQLAlchemy
  - Alembic
  - Docker Compose
  - GitHub Actions
  - Caddy
  - GitHub Container Registry
status: Em desenvolvimento
order: 1
featured: true
repository: https://github.com/lucianofisica/tioluphd
---

## Contexto e autoria

O projeto reúne exercícios de Física, conteúdo matemático e discussões em um mesmo ambiente para apoiar estudo e prática. A coleção inicial informada foi concluída com 23 exercícios distribuídos em 18 tópicos de Física. Luciano Júnior é o desenvolvedor responsável e usa IA como ferramenta de apoio à implementação, revisão, documentação e aprendizado.

## Arquitetura

A aplicação é um monólito FastAPI com renderização no servidor. Os exercícios ficam em arquivos Markdown com metadados YAML, versionados em Git. O PostgreSQL mantém um índice derivado para navegação e consultas e também armazena contas, discussões, posts, denúncias e submissões. O HTML gerado a partir de Markdown passa por sanitização e os recursos do frontend são compilados e servidos pela própria aplicação.

## Implementado

- Catálogo paginado por áreas e tópicos, com notação matemática e discussões vinculadas aos exercícios.
- Contas, perfis, acesso por papéis, autenticação multifator por e-mail para administradores, auditoria, fórum e moderação de denúncias.
- Administração de exercícios e recursos, submissões colaborativas, revisão editorial e identificação de possíveis duplicidades. A publicação registra seu progresso para permitir recuperar operações interrompidas entre o sistema de arquivos e o banco. URLs retiradas retornam HTTP 410.
- Migrations versionadas, testes com pytest e PostgreSQL, verificações com Ruff, Black, mypy e auditorias de dependências. O CI também verifica migrations, recursos estáticos e imagens Docker.
- Logs estruturados, identificação de requisições e checagens de integridade e prontidão. A entrega usa contêiner sem privilégios de root, releases SemVer, imagens identificadas por digest, HTTPS com Caddy, backup criptografado e rotinas documentadas de restauração e rollback.

## Validações históricas

No último ciclo estrutural informado pelo responsável, 381 testes passaram com PostgreSQL. O build e os smoke tests Docker passaram, e o CI voltou a passar após a correção de uma importação no pytest. Em um benchmark sintético com 5.000 exercícios e 5.000 submissões, os fluxos medidos permaneceram dentro do orçamento definido para aquele cenário. Esses volumes são entradas de teste e não representam o catálogo público nem usuários reais.

## Limitações e próximos passos

A infraestrutura de entrega foi ensaiada em ambiente isolado. O primeiro deploy público depende da configuração de VPS, domínio, DNS, credenciais, SMTP e armazenamento externo de backups. Estão planejados busca textual em português, filtros, expansão do catálogo de Física, verificação de e-mail, recuperação de senha e rotinas de retenção, exportação e exclusão de dados. Matemática e Programação são expansões posteriores. Gamificação, progresso individual e simulações seguem em avaliação.
