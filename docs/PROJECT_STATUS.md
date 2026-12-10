# Estado do projeto

## Fase 3B — Professional Profile Implementation

**Atualizado em 10/12/2026.** Versão `0.1.0`, com o MVP, a revisão da Fase 2B e a implementação do perfil profissional aprovado na Fase 3A. A branch principal do [repositório público oficial](https://github.com/lucianofisica/personal-portfolio) é `main`. A política de versionamento está em [AGENTS.md](../AGENTS.md#versionamento).

## Implementado

- Astro `7.4.14` com `output: 'static'` e TypeScript `6.0.3` com o preset `strict`.
- Home, Sobre mim, catálogo e detalhe de projetos, Currículo, Contato, Links e 404 personalizada. O layout comum define `lang="pt-BR"`, metadados de compartilhamento, URLs canônicas nas páginas indexáveis e indicação da página atual. A versão em inglês fica para a Fase 6.
- A Home destaca o Personal Portfolio, primeiro estudo de caso da Content Collection. O build valida o frontmatter em `src/content.config.ts` e gera uma rota por entrada Markdown. O perfil e os links profissionais ficam em `src/content/profile.ts`. Consulte o [guia de conteúdo](CONTENT_GUIDELINES.md).
- A Fase 2B reposiciona o conteúdo da Home, explicita a graduação em Engenharia de Software em andamento com previsão de julho de 2027 e organiza as áreas de atuação e interesse. O catálogo usa grade, estado vazio e links opcionais de repositório. O estudo de caso, o perfil e o currículo receberam ajustes de leitura e hierarquia.
- A Fase 3B acrescenta formação detalhada, cinco experiências profissionais, três experiências científicas, competências por contexto, idiomas e cinco cursos ao perfil. O currículo HTML oferece impressão nativa com CSS para A4. Contato e Central de links exibem o e-mail autorizado, com os perfis profissionais e acadêmicos organizados por grupo. `src/content/career.ts` complementa os dados de identidade e formação em `src/content/profile.ts`.
- O [Design System](DESIGN_SYSTEM.md) preserva os temas Sistema, Claro e Escuro. A navegação usa quebra de linha em telas estreitas, e a preferência de tema continua válida ao mudar de página.
- Domínio oficial registrado na Atualização 004 e URL já configurada em `astro.config.mjs`. O [contexto](PROJECT_CONTEXT.md#produção-e-hospedagem) reúne os dados do registro e a estratégia com Cloudflare Workers Static Assets. Desenvolvimento e prévia são locais. DNS, CI/CD e deploy ficam para a fase de publicação.
- Dependências diretas limitadas a `astro`, `@astrojs/check` `0.9.12` e `typescript`, com lockfile npm. Validação feita com Node.js `24.18.1`, npm `12.2.1` e Git `2.55.0.windows.3`.

## Diagnóstico da coleção de projetos

O problema foi reproduzido em `localhost:4321`. Essa instância de desenvolvimento havia iniciado antes da criação de `src/content.config.ts` e do primeiro Markdown. A Home e o catálogo respondiam sem o projeto, e a rota do estudo de caso retornava 404. A prévia do build anterior já continha o projeto.

Uma segunda instância de desenvolvimento sincronizou a coleção. Na comparação seguinte, o mesmo processo original também respondia com o destaque, o catálogo e o estudo de caso. A causa observada foi o estado desatualizado da coleção nessa instância. A comparação não identifica qual mecanismo interno do Astro deixou de atualizar esse estado. O loader e a geração de rotas foram preservados. O README documenta como reiniciar a instância se o caso se repetir.

## Validação da Fase 3B

- `npm.cmd run check` analisou 21 arquivos com zero erros, avisos ou sugestões. `npm.cmd run build` gerou oito páginas estáticas.
- Desenvolvimento e prévia responderam nas sete rotas públicas e na 404. Foram verificados 77 links internos por ambiente, incluindo âncoras, além do destaque, do catálogo e do estudo de caso.
- Na prévia do Chrome, foram verificadas 48 combinações de rota e largura (320, 375, 768, 1024, 1440 e 1920 px), sem rolagem horizontal medida. O teste conferiu um título principal por página, `lang="pt-BR"`, os três estados do seletor de tema e a persistência entre páginas. A inspeção visual concentrou-se no currículo em tela ampla e em 320 px.
- No Chrome, a ação de impressão acionada pelo teclado abriu uma prévia de três páginas A4. A validação não incluiu impressão física nem publicação de PDF.
- O perfil e o repositório de certificados estavam acessíveis publicamente no GitHub. A verificação externa automatizada não conseguiu abrir LinkedIn, ORCID, Google Acadêmico e Lattes. Os endereços autorizados foram preservados.
- A inspeção do build confirmou um único e-mail público autorizado e a ausência de Word, PDF, foto e arquivos de credenciais entre os formatos conferidos.

## Validação histórica da Fase 2B

| Verificação | Resultado |
| --- | --- |
| `npm.cmd run check` | 19 arquivos analisados, com zero erros, avisos ou sugestões. |
| `npm.cmd run build` | Oito páginas estáticas geradas, incluindo o estudo de caso e a 404, com validação da coleção de projetos. |
| Coleção vazia | Um build isolado sem entradas exibiu o estado vazio do catálogo, omitiu o destaque da Home e deixou de gerar a rota individual. |
| Desenvolvimento e prévia HTTP | Sete rotas com HTTP 200 e rota inexistente com HTTP 404 em cada ambiente. Conferidos idioma, URLs canônicas, links internos, destaque, catálogo, Markdown do estudo de caso, repositório oficial e previsão de julho de 2027. |
| Chrome e Edge | Home, catálogo e estudo de caso verificados visualmente em desenvolvimento e na prévia. Na prévia, as oito páginas foram inspecionadas em uma amostra distribuída entre 320, 375, 768, 1024, 1440 e 1920 px. Sem rolagem horizontal observada nessa amostra. |
| Acessibilidade e console | Testados o foco visível, o atalho de conteúdo, o retorno da 404, a persistência de Claro e Escuro entre rotas e a mudança de esquema em Sistema. A Home também foi inspecionada com movimento reduzido emulado. O console da Home ficou sem mensagens após limpar e recarregar. |
| Evidências locais | Capturas completas da Home, do catálogo mobile e do estudo de caso em `.astro/phase-2b/screenshots/`, diretório ignorado pelo Git. |

## Auditoria de dependências da Fase 1A

O `npm audit` registrou quatro entradas moderadas na cadeia `astro` → `svgo` → `css-select` / `css-what`, sem alertas altos ou críticos. Três avisos foram atribuídos a `css-what`. As demais entradas representam a propagação pela cadeia de dependências.

- [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4)
- [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942)
- [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)

A Fase 1B preservou o manifesto e o lockfile. A Home usa um favicon PNG próprio e não processa SVG de terceiros.

## Pendências

- Confirmar a ativação e a data de vencimento no painel do Registro.br.
- Disponibilizar `20260812_104452.webp` e os originais FULL e ZIP por anexo ou caminho autorizado. A fotografia requer revisão de enquadramento, crachá e metadados. Os PDFs públicos revisados requerem aprovação específica.
- Revisar os textos da Home, Sobre mim, Currículo e estudo de caso antes do deploy.
- Aguardar autorização antes de iniciar a Fase 3C. A produção científica detalhada permanece na Fase 4.
