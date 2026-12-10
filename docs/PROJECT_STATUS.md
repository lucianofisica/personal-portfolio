# Estado do projeto

## Fase 1B — Design System

**Atualizado em 10/12/2026.** Versão `0.1.0`, com as Fases 1A e 1B implementadas. A Atualização de Arquitetura 003 consolida o versionamento dessas entregas na branch `main` do [repositório público oficial](https://github.com/lucianofisica/personal-portfolio). A política de commits e pushes está em [AGENTS.md](../AGENTS.md#versionamento).

## Implementado

- Astro `7.4.14` com `output: 'static'` e TypeScript `6.0.3` com o preset `strict`.
- Home na raiz `/`, com `lang="pt-BR"`, identidade LJ, favicon, cabeçalho, rodapé e links para GitHub e LinkedIn. O conteúdo do perfil permanece separado do layout. A versão em inglês fica para a Fase 6.
- Design System com tokens semânticos, layout fluido e temas Sistema, Claro e Escuro. A preferência é salva no navegador e aplicada antes da renderização. Veja [Design System](DESIGN_SYSTEM.md).
- Domínio oficial registrado na Atualização 004 e URL já configurada em `astro.config.mjs`. O [contexto](PROJECT_CONTEXT.md#produção-e-hospedagem) reúne os dados do registro e a estratégia com Cloudflare Workers Static Assets. Desenvolvimento e prévia são locais. DNS, CI/CD e deploy ficam para a fase de publicação.
- Dependências diretas limitadas a `astro`, `@astrojs/check` `0.9.12` e `typescript`, com lockfile npm. Validação feita com Node.js `24.18.1`, npm `12.2.1` e Git `2.55.0.windows.3`.

## Validação executada

| Verificação | Resultado |
| --- | --- |
| `npm.cmd run check` | Sete arquivos analisados, com zero erros, avisos ou sugestões. |
| `npm.cmd run build` | `dist/index.html`, CSS e favicon gerados. |
| `npm.cmd run dev` e `npm.cmd run preview` | Home respondeu HTTP 200 nos dois servidores. HTML com `lang="pt-BR"`, rotas locais e URLs profissionais fornecidas. Favicon respondeu HTTP 200 na prévia. |
| Edge e DevTools | Layout inspecionado em 320, 375, 768, 1024, 1440 e 1920 px, sem rolagem horizontal observada. Claro e Escuro persistiram após recarregar. Sistema respondeu à emulação claro/escuro. Atalho para conteúdo e foco no primeiro link profissional verificados com teclado. |
| Console | Após identificar o seletor com `id`, o painel Issues mostrou zero ocorrências. O Console exibiu dois avisos de `Permissions-Policy` para recursos de anúncios. Esse cabeçalho estava ausente na resposta HTTP do servidor local. |
| Contraste | Acento sobre o fundo claro de 4,94:1 e sobre a superfície escura de 6,85:1. Bordas dos controles acima de 3:1 nos pares avaliados. |
| Git | `node_modules/`, `dist/`, `.astro/`, `.npm-cache/` e padrões de arquivos locais sensíveis ignorados. Busca por padrões comuns de credenciais sem ocorrências. |

## Auditoria de dependências da Fase 1A

O `npm audit` registrou quatro entradas moderadas na cadeia `astro` → `svgo` → `css-select` / `css-what`, sem alertas altos ou críticos. Três avisos foram atribuídos a `css-what`. As demais entradas representam a propagação pela cadeia de dependências.

- [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4)
- [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942)
- [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)

A Fase 1B preservou o manifesto e o lockfile. A Home usa um favicon PNG próprio e não processa SVG de terceiros.

## Pendências

- Confirmar a ativação e a data de vencimento no painel do Registro.br.
- Autorização do Luciano antes de iniciar a Fase 2.
