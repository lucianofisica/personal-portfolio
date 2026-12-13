# Estado do projeto

## Fase 4B — Academic Profile Implementation, concluída e aprovada

Versão `0.1.0`, com perfil profissional, materiais aprovados e cinco estudos de caso. A branch principal do [repositório público oficial](https://github.com/lucianofisica/personal-portfolio) é `main`. A política de versionamento está em [AGENTS.md](../AGENTS.md#versionamento).

## Implementado

- Astro `7.4.14` com `output: 'static'` e TypeScript `6.0.3` com o preset `strict`.
- Home, Sobre mim, catálogo e detalhe de projetos, Currículo, Contato, Links e 404 personalizada. O layout comum define `lang="pt-BR"`, metadados de compartilhamento, URLs canônicas nas páginas indexáveis e indicação da página atual. A versão em inglês fica para a Fase 6.
- A Home e o currículo HTML destacam Tio Lu PhD, Orion MMGD e Supermarket App. O catálogo também apresenta Planilhas Automatizadas e Personal Portfolio. O build valida o frontmatter em `src/content.config.ts` e gera uma rota por entrada Markdown. O perfil e os links profissionais ficam em `src/content/profile.ts`. Consulte o [guia de conteúdo](CONTENT_GUIDELINES.md).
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

## Complemento da Fase 3B

- O vínculo de professor de Física no Colégio Intensivo aparece no currículo HTML e no PDF completo como encerrado em dezembro de 2026. Os vínculos ativos aparecem primeiro. A titulação em todas as apresentações é Doutor em Física, com Física Teórica e Computacional como área de pesquisa.
- A Home usa o retrato profissional ao lado da apresentação em telas largas. Sobre mim inclui um registro do Advances in Computational and Theoretical Physics (ACTP) 2026 e uma foto tocando bateria em Além da ciência. O recorte do ACTP preserva o nome do evento e exclui o crachá e o retrato de outra pessoa presente no painel. As três cópias WebP foram verificadas quanto a EXIF, XMP, ICC e dados de localização. O Astro produz variantes responsivas.
- Os currículos aprovados, em duas e três páginas, ficam em `public/resume/`. Ambos usam julho de 2027 e somente o e-mail autorizado. A revisão conferiu todas as páginas renderizadas, texto selecionável, metadados, ausência de anexos e cinco destinos de links por documento. O currículo HTML permanece disponível com impressão.
- Os dois DOCX indicavam dezembro de 2027. Os originais também descrevem projetos técnicos e publicações que ainda não foram incorporados ao site. O FULL inclui atividades científicas e de organização de evento. O ZIP seleciona CombatIQ e ALLTS para destacar a experiência em tecnologia. Os PDFs de revisão omitem a contagem de registros da ANEEL, a versão do protótipo de planilhas e rótulos de estágio dos projetos até que possam ser confirmados. Mantêm os nomes provisórios e as descrições técnicas para revisão.

### Revisão editorial final

A Home separa a apresentação breve dos links secundários. Sobre mim substitui as listas duplicadas de formação, cargos, interesses e perfis por uma narrativa com quatro marcos, fotos e acesso a Currículo e Projetos. O Currículo mantém os detalhes e aproveita duas colunas em telas largas, com uma coluna em telas estreitas e na impressão. Contato concentra e-mail, localização e perfis profissionais. A Central de links continua como índice de perfis externos.

- A verificação de tipos passou em 21 arquivos sem diagnósticos. O build isolado gerou oito páginas e 11 variantes de imagens. No Chrome, desenvolvimento e prévia passaram por 48 combinações de rota e largura por ambiente, em 320, 375, 768, 1024, 1440 e 1920 px, sem rolagem horizontal. Foram conferidos 16 destinos internos por ambiente, temas, persistência, foco, atalho de teclado e carregamento das fotos. O menor contraste medido nos textos de apresentação da Home foi 7,24:1 em Claro e 6,15:1 em Escuro. A exportação de teste do currículo HTML gerou três páginas A4 com texto selecionável. O build de revisão fica separado do `dist/` usual e não contém PDFs nem originais.

### Atualização editorial 001

A legenda apresenta o nome oficial do ACTP, a Home passa a usar Ciência e Engenharia de Dados e o perfil situa o início da programação científica e da modelagem em 2015, com C e Fortran na iniciação científica. Os dois PDFs receberam o marco de 2015 e a primeira menção ao ACTP foi expandida no PDF completo. Em desenvolvimento e na prévia isolada, foram validados Home, Sobre mim e Currículo, as seis larguras de referência na grade de interesses, os três temas e a associação entre cargos, períodos e atividades dos quatro vínculos confirmados.

### Validação final com a configuração padrão

`npm.cmd run check` verificou 21 arquivos sem diagnósticos e `npm.cmd run build` gerou oito páginas. Na prévia do Chrome, as oito rotas responderam nas seis larguras de referência, sem rolagem horizontal medida. Foram testados os três temas e sua persistência, o carregamento das fotos, o atalho de teclado, os dois downloads pelo teclado e a impressão do currículo HTML em três páginas A4. Os PDFs baixados são idênticos aos arquivos aprovados e contêm texto selecionável. O build contém apenas os materiais aprovados, sem originais, anexos, metadados privados nos ativos ou arquivos de preparação.

## Auditoria de dependências da Fase 1A

O `npm audit` registrou quatro entradas moderadas na cadeia `astro` → `svgo` → `css-select` / `css-what`, sem alertas altos ou críticos. Três avisos foram atribuídos a `css-what`. As demais entradas representam a propagação pela cadeia de dependências.

- [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4)
- [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942)
- [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)

A Fase 1B preservou o manifesto e o lockfile. A Home usa um favicon PNG próprio e não processa SVG de terceiros.

Na finalização da Fase 3B, uma nova consulta com `npm audit` reportou os mesmos quatro alertas moderados e nenhum alto ou crítico. As dependências e o lockfile foram preservados.

## Validação da Fase 3C

- `npm.cmd run check` verificou 22 arquivos sem diagnósticos. O build padrão de `npm.cmd run build` gerou 12 páginas estáticas, incluindo os cinco estudos de caso e a 404.
- Desenvolvimento e prévia passaram por 12 rotas, 72 combinações de rota e largura e 26 destinos internos por ambiente. A matriz usou 320, 375, 768, 1024, 1440 e 1920 px, sem rolagem horizontal detectada. Foram verificados teclado, três temas com persistência, fotografias e os dois downloads. A impressão do currículo HTML permaneceu em três páginas A4.
- A ordem editorial e os destaques são definidos em metadados e independem dos títulos provisórios. A revisão conferiu as categorias, os estados, a coautoria do Orion e a distinção entre resultados históricos e trabalho planejado. Os repositórios foram confirmados como públicos. Para o Supermarket App, a confirmação veio de uma consulta anônima à API do GitHub após a consulta pela ferramenta de navegação não abrir o endereço.
- A contagem histórica de registros do Orion foi omitida, pois a análise integral depende de um conjunto de dados externo. Os testes e o benchmark dos projetos externos aparecem como registros informados, sem reexecução nesta fase.
- Foram produzidas 14 capturas da Home, do catálogo e dos cinco estudos de caso, em desktop Claro e celular Escuro, em `.astro/phase-3c/screenshots/`. A revisão do build confirmou a integridade dos PDFs e dos materiais aprovados, sem documentos originais, configurações privadas ou arquivos temporários. Manifesto e lockfile foram preservados.

## Pendências

- Confirmar a ativação e a data de vencimento no painel do Registro.br.
- Acompanhar os alertas moderados de dependências e manter a revisão de privacidade prevista para a publicação do site.
- A definição das quatro marcas provisórias permanece em avaliação.
- Confirmar as URLs institucionais da tese e da dissertação. A divulgação da fotografia coletiva de 2024 depende das autorizações das pessoas retratadas.
- Confirmar o certificado e a denominação oficial da atividade de Engenharia de Dados de 2025. Incorporar as novas atividades em uma revisão futura dos currículos PDF.
- Revisar a privacidade do repositório externo de certificados antes do lançamento.

## Fase 5 — Interactive Portfolio

As Fases 5A (planejamento) e 5B (implementação) estão concluídas e aprovadas. O catálogo oferece Todas e oito áreas extraídas da coleção, com contagem acessível e acesso aos cinco projetos sem JavaScript. Os estudos de caso exibem metadados e a composição das linguagens a partir do snapshot público versionado. O status editorial e a ordem dos projetos seguem no Markdown.

A coleta de 12 de dezembro de 2026 confirmou cinco repositórios públicos com `archived: false`. A API identificou MIT no Tio Lu PhD e retornou listas vazias de releases públicas para os cinco. O comando manual e os procedimentos de manutenção estão no [guia de conteúdo](CONTENT_GUIDELINES.md#metadados-públicos-do-github).

- `npm.cmd run check` verificou 33 arquivos com zero diagnósticos. `npm.cmd run build` gerou 13 páginas estáticas, inclusive com o `fetch` do Node bloqueado para verificar a independência da API no build.
- Cinco testes com respostas simuladas cobriram falhas parciais, 404, repositório privado, dados inválidos, timeout, 403 comum e limites primário e secundário da API.
- Na prévia, o catálogo e os cinco estudos de caso foram verificados em 320, 390, 768 e 1440 px nos três temas. Foram testados filtro por teclado, contagem, catálogo sem JavaScript, URLs, percentuais, ausência de rolagem horizontal e Lightbox em Início e Pesquisa. Os dois PDFs servidos conferem com os arquivos aprovados.
- A atualização é manual por `npm.cmd run github:update` até a automação prevista para a Fase 7.

## Entrega da Fase 4B

- Pesquisa reúne trajetória científica, TIQNano, artigos de 2023 e 2026, tese, dissertação, TCC, eventos e perfis acadêmicos. Os métodos e resultados ficam visíveis e incluem seis equações em MathML verificadas nas fontes.
- A seção de extensão universitária e divulgação científica distingue atuação na ExpoFísica, edições certificadas e registros fotográficos. O currículo HTML inclui formação complementar, certificações intermediárias e experiências com o Laboratório Orion e o Django Girls. As duas certificações da Estácio compartilham 88 h. Os PDFs aprovados foram preservados.
- O Lightbox global usa um diálogo nativo no layout comum. Exibe imagens integrais com legenda e crédito, restaura foco e rolagem ao fechar e mantém os links diretos como fallback sem JavaScript.
- O proprietário confirmou expressamente os direitos e autorizou a reutilização pública da Figura 5 do artigo de 2023. Pesquisa usa o recorte autoral de 664 × 243 px, com legenda em português e crédito. Originais privados, PDFs acadêmicos e demais materiais sem autorização permanecem fora do repositório.
- A revisão anterior conferiu 13 rotas, 52 combinações de rota e largura, os três temas, seis equações e 48 ciclos do Lightbox em Pesquisa. A validação de encerramento confirmou a verificação de tipos e o build estático.

## Fase 6 — Internationalization

As Fases 6A e 6B estão concluídas e aprovadas visual e editorialmente. O roteamento nativo do Astro preserva as 12 rotas indexáveis em português brasileiro na raiz e gera equivalentes em `/en/`, incluindo os cinco estudos de caso. As views, os componentes e os dados comuns são compartilhados. O seletor mantém a página equivalente, o tema e, com JavaScript, as âncoras correspondentes. O layout gera SEO localizado, canonical próprio e `hreflang` recíproco. A próxima etapa prevista é a Fase 7 — Production Release. [Guia de manutenção bilíngue](CONTENT_GUIDELINES.md#conteúdo-bilíngue)

- `npm.cmd run check` verificou 55 arquivos sem diagnósticos. `npm.cmd run build` gerou 26 páginas estáticas com o `fetch` do Node bloqueado. Os cinco testes da integração com GitHub passaram.
- Na validação de encerramento, as oito categorias e a opção Todas retornaram os mesmos slugs, na mesma ordem editorial, nos dois idiomas. As 24 rotas indexáveis e as duas páginas de erro foram verificadas na prévia.
- No Chrome, a prévia confirmou os 12 pares, os links nos dois idiomas, os metadados de SEO, as páginas de erro e a troca com e sem JavaScript. Foram conferidas 96 combinações de rota e largura (320, 390, 768 e 1440 px), além dos três temas, navegação por teclado, âncoras, filtros, Lightbox, detalhes de eventos e estilos de impressão. As seis equações usam a mesma marcação MathML, e as sete figuras usam os mesmos arquivos nos dois idiomas.
- O snapshot e os dois PDFs aprovados mantêm seus hashes. Os downloads em inglês informam que os arquivos estão em português. A atualização dos PDFs em português e a criação e aprovação das duas versões inglesas ficam pendentes.
- `/404.html` é o fallback estático. A página inglesa de apoio em `/en/404/` já existe, e o tratamento HTTP localizado na hospedagem fica para a Fase 7.

## Fase 7A.3 — Currículos públicos aprovados

O gerador isolado usa um único subtítulo localizado por variante, com a titulação e o direcionamento profissional. A graduação em Engenharia de Software em andamento segue no resumo e na formação. Cada página de currículo oferece o compacto de Perfil Geral no mesmo idioma, além do HTML completo e da impressão. As demais variantes e seus HTMLs continuam no gerador privado.

As duas versões portuguesas anteriores estão no acervo privado em `curriculum/archive/phase-7a3/`, com os SHA-256 de origem preservados. O PDF completo foi retirado do build. Os links públicos para o repositório externo de certificados foram retirados nos dois idiomas. A revisão de privacidade desse repositório permanece pendente, e a retirada dos links não elimina exposições no repositório externo nem no histórico Git.

O proprietário aprovou os currículos, a promoção e a interface, concluindo a Fase 7A.3. O painel usa o rótulo Perfil geral e permanece restrito ao loopback. A hospedagem privada protegida por Cloudflare Access depende de autorização futura.

- As 12 variantes privadas ficaram com duas páginas A4. A validação confirmou subtítulos, correspondência HTML/PDF e downloads pelo painel.
- `npm.cmd run check` passou sem diagnósticos e `npm.cmd run build` gerou 26 páginas estáticas. Os cinco testes da integração com GitHub passaram. Na prévia, os dois downloads por teclado retornaram os mesmos SHA-256 do gerador e o endereço anterior do PDF completo retornou HTTP 404. A impressão, a troca de idioma com persistência de tema e quatro larguras de tela nos três temas foram verificadas.

## Fases 7B e 7C.1 — Arquitetura e preparação local aprovadas

- A Fase 7B foi aprovada com dois Workers independentes de Static Assets, Workers Builds no portfólio público e publicação manual do painel privado protegido por Cloudflare Access e MFA. O [plano de publicação](DEPLOYMENT_PLAN.md) reúne a configuração, os comandos e a sequência de validação.
- A Fase 7C.1 preparou o Wrangler público sem domínio vinculado, o `_headers` e a geração pós-build do fallback inglês, sitemap e robots. O build preserva as 26 páginas e os PDFs públicos existentes, com um HTML auxiliar para o fallback inglês. O sitemap contém somente as 24 URLs canônicas.
- `npm.cmd run check`, os cinco testes da integração GitHub e `npm.cmd run build` passaram. Os dois PDFs são idênticos aos do commit de referência. A prévia do Astro respondeu 200 às rotas válidas testadas e 404 a páginas e arquivos inexistentes, usando o fallback português também sob `/en/`. No Chrome foram conferidos navegação bilíngue, filtro, tema, Lightbox por teclado, MathML, downloads, ação de impressão e largura mobile.
- O proprietário aprovou e encerrou a preparação local. A validação dos headers, do HTTP 404 localizado, do DNS e do HTTPS permanece pendente na hospedagem. A validação de Access será feita com artefatos sintéticos antes de qualquer publicação de currículos privados.
