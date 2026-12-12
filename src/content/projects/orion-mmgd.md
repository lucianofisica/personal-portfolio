---
title: Orion MMGD
description: Projeto colaborativo de Engenharia de Dados com armazenamento local e análise exploratória de dados públicos da ANEEL sobre geração distribuída.
category: Engenharia de Dados
secondaryCategory: Análise de Dados e Energia
technologies:
  - Python
  - Pandas
  - MinIO
  - Jupyter Notebook
  - NumPy
  - Docker Compose
  - Bash
  - MinIO Client
status: Protótipo colaborativo em desenvolvimento
order: 2
featured: true
repository: https://github.com/lucianofisica/OrionProjetoEstudo-MMGD
---

## Contexto e coautoria

O projeto surgiu em 2025, durante minha participação no Grupo de Estudos em Engenharia de Dados do [Laboratório Orion](https://orion.ufal.br/), vinculado à Universidade Federal de Alagoas (UFAL). Desenvolvido de forma colaborativa, o projeto busca aplicar conhecimentos de Engenharia de Dados à exploração e ao processamento de dados públicos sobre geração distribuída de energia no Brasil.

Luciano Júnior e Magno Hortêncio são coautores deste projeto educacional. O estudo começou com dados fictícios e evoluiu para registros públicos da ANEEL sobre micro e minigeração distribuída de energia, com foco na geração solar fotovoltaica distribuída no Brasil. O objetivo é tornar reproduzíveis a ingestão, o armazenamento, o tratamento e a análise desses dados.

## Implementado

- Ambiente local com MinIO em Docker Compose e volume persistente para guardar arquivos brutos.
- Notebook em Jupyter com renomeação de colunas, identificação e tratamento inicial de valores ausentes, contagem de registros e estatísticas descritivas.
- Versão inicial de um script Bash para criar o bucket `landing-zone` e enviar um CSV, além de documentação do domínio e da arquitetura pretendida. O script de envio ainda requer correções.

O notebook e o armazenamento são as primeiras partes do estudo. O CSV completo da ANEEL é externo ao Git, e a análise integral ainda não pode ser reproduzida apenas com os arquivos versionados.

## Limitações e próxima entrega

O notebook depende de um CSV externo e ainda precisa de conversões explícitas de datas e números e de uma avaliação de valores ausentes por coluna. O projeto precisa completar as dependências e o exemplo de configuração, corrigir o upload e incluir uma pequena amostra para validação. Testes automatizados, CI e automatização de ponta a ponta seguem pendentes.

A próxima entrega é um fluxo reproduzível **dados da ANEEL → MinIO → DuckDB ou Pandas → relatório de qualidade**, com preservação dos identificadores originais, smoke test e instruções de execução. Hive Metastore, Trino ou Presto, dbt, Airflow e ferramentas de visualização como Superset ou Metabase ficam como opções a avaliar após essa entrega.
