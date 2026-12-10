# Estado do projeto

## Fase 2 — Core Portfolio

**Atualizado em 10/12/2026.** Versão `0.1.0`, com o MVP implementado após aprovação visual da Fase 1B. A branch principal do [repositório público oficial](https://github.com/lucianofisica/personal-portfolio) é `main`. A política de versionamento está em [AGENTS.md](../AGENTS.md#versionamento).

## Implementado

- Astro `7.4.14` com `output: 'static'` e TypeScript `6.0.3` com o preset `strict`.
- Home, Sobre mim, catálogo e detalhe de projetos, Currículo, Contato, Links e 404 personalizada. O layout comum define `lang="pt-BR"`, metadados de compartilhamento, URLs canônicas nas páginas indexáveis e indicação da página atual. A versão em inglês fica para a Fase 6.
- A Home destaca o Personal Portfolio, primeiro estudo de caso da Content Collection. O build valida o frontmatter em `src/content.config.ts` e gera uma rota por entrada Markdown. O perfil e os links profissionais ficam em `src/content/profile.ts`. Consulte o [guia de conteúdo](CONTENT_GUIDELINES.md).
- O [Design System](DESIGN_SYSTEM.md) preserva os temas Sistema, Claro e Escuro. A navegação usa quebra de linha em telas estreitas, e a preferência de tema continua válida ao mudar de página.
- Domínio oficial registrado na Atualização 004 e URL já configurada em `astro.config.mjs`. O [contexto](PROJECT_CONTEXT.md#produção-e-hospedagem) reúne os dados do registro e a estratégia com Cloudflare Workers Static Assets. Desenvolvimento e prévia são locais. DNS, CI/CD e deploy ficam para a fase de publicação.
- Dependências diretas limitadas a `astro`, `@astrojs/check` `0.9.12` e `typescript`, com lockfile npm. Validação feita com Node.js `24.18.1`, npm `12.2.1` e Git `2.55.0.windows.3`.

## Validação executada

| Verificação | Resultado |
| --- | --- |
| `npm.cmd run check` | 18 arquivos analisados, com zero erros, avisos ou sugestões. |
| `npm.cmd run build` | Oito páginas estáticas geradas, incluindo o estudo de caso e a 404, com validação da coleção de projetos. |
| Prévia HTTP | Sete rotas com HTTP 200 e rota inexistente com HTTP 404. Títulos e descrições distintos, URLs canônicas, Open Graph, idioma, links internos e recursos estáticos conferidos. |
| Edge e DevTools | Oito páginas inspecionadas em uma amostra distribuída entre 320, 375, 768, 1024, 1440 e 1920 px. Sem rolagem horizontal observada nessa amostra. Testados o atalho de conteúdo, o caminho Home → catálogo → estudo de caso, o LinkedIn, a persistência de Claro e Escuro e a mudança de esquema em Sistema. |
| Console | O Edge apresentou os avisos de `Permissions-Policy` já observados na Fase 1B. A navegação para o endereço inexistente registrou o HTTP 404 esperado. |
| Contraste | A paleta de conteúdo e foco foi preservada. O texto sobre o botão de acento tem 5,17:1 no Claro e 7,49:1 no Escuro. |

## Auditoria de dependências da Fase 1A

O `npm audit` registrou quatro entradas moderadas na cadeia `astro` → `svgo` → `css-select` / `css-what`, sem alertas altos ou críticos. Três avisos foram atribuídos a `css-what`. As demais entradas representam a propagação pela cadeia de dependências.

- [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4)
- [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942)
- [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)

A Fase 1B preservou o manifesto e o lockfile. A Home usa um favicon PNG próprio e não processa SVG de terceiros.

## Pendências

- Confirmar a ativação e a data de vencimento no painel do Registro.br.
- Revisar os textos da Home, Sobre mim, Currículo e estudo de caso antes do deploy. O currículo ainda depende de conteúdo profissional aprovado.
- Aguardar autorização antes de iniciar a Fase 3.
