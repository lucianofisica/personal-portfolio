---
title: Planilhas Automatizadas
description: Automação administrativa que extrai e valida dados de comprovantes, evita registros duplicados e regenera planilhas Excel a partir do SQLite.
category: Automação
secondaryCategory: Qualidade de Dados
technologies:
  - Python 3.12
  - SQLite
  - Telegram Bot API
  - openpyxl
  - pypdf
  - ReportLab
  - Pillow
  - unittest
  - TOML
status: Protótipo funcional
order: 4
repository: https://github.com/lucianofisica/planilhasAutomatizadas
---

## Contexto e objetivo

O registro manual de comprovantes pode introduzir erros de digitação, duplicidades e correções difíceis de acompanhar. O protótipo organiza o recebimento, a conferência e a exportação dos dados. Um comprovante recebido é uma evidência aguardando conferência, sem confirmação automática de crédito bancário.

## Arquitetura

O fluxo segue **Telegram ou pasta local → preservação do documento → extração e validação → SQLite → Excel**. O bot usa a biblioteca padrão do Python. O SQLite é a fonte de verdade e o Excel pode ser regenerado. Uma falha na exportação preserva os registros já gravados. Casos ambíguos são encaminhados para revisão humana.

## Implementado

- Recebimento de PDFs por um grupo autorizado ou por pasta local. Os documentos com texto selecionável são processados individualmente. A legenda do Telegram pode complementar os campos extraídos.
- Extração de cliente, pedido, data, valor, forma de pagamento e identificador da transação. Valores são gravados em centavos. O original é preservado e o SHA-256 ajuda a detectar arquivos repetidos. A deduplicação também considera transação e atualização do Telegram.
- Cadastro de clientes por CLI e importação por CSV. Pendências podem ser corrigidas ou descartadas com registro no histórico. A exportação atualiza a planilha e trata fórmulas provenientes de entradas como texto.
- Diagnóstico da instalação, limites de tamanho e isolamento de falhas. O projeto mantém tokens, configurações locais, comprovantes, bancos e planilhas reais fora do versionamento e usa dados fictícios nos exemplos.

## Validação histórica e próximos passos

A versão histórica 0.2.0 registrou 21 testes automatizados aprovados e foi testada em um grupo privado do Telegram, conforme informado pelo responsável. O protótipo ainda depende de adaptação à planilha real e validação do fluxo operacional. O próximo passo é um piloto assistido para conferir campos, formatos, erros e pendências.

OCR, interface gráfica, instalador Windows, atualização automática e hospedagem em nuvem permanecem fora da versão validada. Backup, retenção e distribuição automatizada podem ser avaliados após o piloto.
