---
title: Supermarket App
subtitle: Rastreamento colaborativo de preços
description: Backend experimental que combina visão computacional local e consultas geoespaciais para registrar preços de supermercados.
category: Backend e Inteligência Artificial
secondaryCategory: Visão Computacional
technologies:
  - FastAPI
  - Ollama
  - RethinkDB
  - Docker Compose
  - Python
  - Pydantic
  - llama3.2-vision
  - HTTPX
  - Bruno HTTP Client
status: MVP técnico experimental
order: 3
featured: true
repository: https://github.com/lucianofisica/supermarket-app
---

## Contexto e proposta

Preços mudam entre estabelecimentos próximos. A proposta é usar fotos de etiquetas e recibos enviados por consumidores para apoiar comparações e estimar o custo de uma compra. O escopo atual é um backend experimental que pode ser explorado localmente pela documentação interativa da API ou por uma coleção do Bruno.

## Arquitetura

FastAPI expõe a API, RethinkDB armazena mercados, preços e carrinhos, e Ollama roda localmente o modelo multimodal `llama3.2-vision`. O serviço de OCR envia as imagens em base64 e transforma a resposta do modelo em dados estruturados. Um índice geoespacial permite consultar mercados dentro de um raio. Docker Compose organiza os serviços no ambiente local.

## Implementado

- Upload de imagens de etiquetas ou recibos e extração de produto, preço, unidade, marca e data. A instrução ao modelo distingue preço de venda de preço por quilograma ou litro.
- Cadastro de mercados com coordenadas e busca por latitude, longitude e raio.
- Submissão colaborativa de preços, deduplicação de submissões iguais em uma janela de 24 horas e registro de confirmações em um `trust_score`.
- Carrinho demonstrativo que permite adicionar itens e calcular um total estimado.

## Limitações e próximos passos

OCR, submissão e carrinho ainda funcionam como fluxos parcialmente separados. A comparação entre mercados, o cálculo do carrinho por mercado, a validade temporal dos preços e o uso do `trust_score` nas respostas fazem parte da evolução. Identidade persistente, carrinhos individuais, autenticação, frontend, testes automatizados confiáveis, CI e ambiente de produção permanecem pendentes.
