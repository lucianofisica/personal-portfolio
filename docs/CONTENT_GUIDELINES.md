# Gerenciamento de conteúdo

## Conteúdo bilíngue

Mantenha as rotas em português na raiz e as equivalentes em `src/pages/en/`. As rotas chamam as views compartilhadas em `src/views/`. Em componentes, use `useLocale(Astro.currentLocale)` para rótulos curtos, formatação e links internos. Links para arquivos públicos, DOI, e-mail e sites externos mantêm seus destinos. Use `en-US` para datas, números e percentuais em inglês.

Mantenha os dados de referência em `profile.ts`, `career.ts` e `academic.ts`. Atualize os módulos correspondentes `*-en.ts` ao editar conteúdo localizado. As traduções reutilizam instituições, identificadores e arquivos, e os pares de listas precisam manter a mesma ordem. Preserve títulos bibliográficos, nomes próprios, unidades e equações. Na página Pesquisa, o título traduzido de um trabalho acadêmico aparece identificado junto ao original.

| Português | Inglês |
| --- | --- |
| Doutorado em Física / graduando em Engenharia de Software | PhD in Physics / Software Engineering Undergraduate |
| Física Teórica e Computacional / Computação Científica | Theoretical and Computational Physics / Scientific Computing |
| Iniciação científica / experiência científica | Undergraduate Research / Research Experience |
| Extensão universitária / divulgação científica / formação complementar | University Outreach / Science Outreach / Additional Training |
| Instabilidade modulacional / autoaprisionamento / desordem correlacionada / emaranhamento quântico | Modulational Instability / Self-trapping / Correlated Disorder / Quantum Entanglement |
| Dissertação de mestrado / tese de doutorado / TCC | Master’s Thesis / Doctoral Dissertation / Undergraduate Thesis |

Para cada projeto em `src/content/projects/`, crie uma tradução em `src/content/projects-en/` com o mesmo nome de arquivo e a mesma hierarquia de títulos Markdown. Na tradução, cadastre a descrição, o subtítulo quando existir e os rótulos dos links na ordem original. O título do projeto, as categorias, a ordem, os destaques, o estado editorial, as tecnologias, os destinos e o snapshot do GitHub vêm da entrada principal. Atualize o mapa de rótulos em `src/content/projects.ts` se acrescentar uma categoria. O build recusa pares ausentes, órfãos ou incompatíveis.

O layout gera canonical próprio e alternates recíprocos para PT-BR e EN. O `x-default` usa o equivalente em português. Mantenha as duas páginas de erro fora do futuro sitemap. O Astro estático usa `/404.html` como fallback e oferece `/en/404/` como página inglesa de apoio. A regra da hospedagem para devolver a página inglesa com status HTTP 404 sob `/en/` fica para a Fase 7.

Cada versão do currículo HTML oferece um único PDF compacto de Perfil Geral em seu idioma. Preserve as URLs dos downloads.

## Perfil e links profissionais

Edite `src/content/profile.ts` para atualizar nome, localização, apresentações, formação, interesses e links profissionais e acadêmicos. Atualize o campo `email` para alterar o `mailto:` nas páginas. Na formação, mantenha instituição, período, situação e previsão de conclusão quando aplicável. Área, tese e dissertação são opcionais. Cadastre apenas destinos confirmados com rótulo descritivo.

Edite `src/content/career.ts` para atualizar experiências profissionais, científicas e complementares, competências, idiomas e cursos. Use períodos explícitos para vínculos simultâneos e mantenha as atividades verificáveis. No Currículo, liste os vínculos ativos antes dos encerrados. Diferencie níveis autodeclarados, prática em projetos e conhecimentos em desenvolvimento. Para cadastrar uma formação complementar, informe título, instituição, ano e carga horária. Registre certificações intermediárias pela data de emissão e esclareça cargas curriculares compartilhadas. Mantenha voluntariado e treinamento comunitário separados de experiência profissional.

A Home resume identidade e interesses e dá acesso a Projetos e Currículo. Sobre mim reúne a narrativa, os marcos acadêmicos e as fotos. Currículo concentra as informações profissionais e acadêmicas detalhadas. Projetos reúne catálogo e estudos de caso, Contato oferece canais de comunicação e Central de links organiza os perfis externos. Pesquisa apresenta os resultados e métodos científicos com níveis de leitura acessível e técnico.

## Conteúdo científico

Edite `src/content/academic.ts` para atualizar dados do grupo, publicações, trabalhos acadêmicos, eixos, métodos e eventos. Mantenha as publicações e os trabalhos em ordem cronológica inversa. Preserve a ordem de autoria, o DOI, o ano bibliográfico e a data de publicação online quando forem diferentes. Consulte os documentos acadêmicos para datas de defesa e mantenha-as distintas das datas administrativas no currículo.

Na linha do tempo, agrupe papéis do mesmo evento. Distinga participação, organização, autoria de trabalho apresentado e apresentação individual. Indique oral ou pôster somente quando a evidência identificar a modalidade. Use texto para sintetizar os comprovantes e mantenha os originais, identificadores e o registro de organização no acervo privado. Revise a privacidade do repositório externo Certificates antes do lançamento público.

As figuras permitidas entram em `src/assets/research/`, com texto alternativo, legenda, origem, licença e indicação de alterações. Confira eixos, escalas e rótulos na resolução original. Mantenha os PDFs acadêmicos e os derivados em revisão fora dos ativos do site até a autorização pertinente. O artigo de 2026 tem licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), com a ressalva de créditos de terceiros na [página oficial](https://link.springer.com/article/10.1007/s11071-026-12633-2#rightslink). O proprietário confirmou os direitos de reutilização pública do recorte autoral da Figura 5 do artigo de 2023. Preserve o crédito e o [DOI](https://doi.org/10.1007/s11071-022-08170-3). Para outros materiais ou para a versão editorial, confira a autorização aplicável.

Referências do TIQNano e do orientador: [página do grupo](https://sites.google.com/site/wandearley/pesquisa/tiqnano), [página pessoal](https://sites.google.com/site/wandearley), [perfil institucional na UFAL](https://sigaa.sig.ufal.br/sigaa/public/docente/portal.jsf?siape=2657132) e [Instagram do grupo](https://www.instagram.com/tiqnano.ufal/). A denominação expandida, a condição de integrante e o responsável foram confirmados pelo proprietário. O SIGAA confirma o vínculo do orientador com o Instituto de Física. A página do grupo está em construção.

## Fotografia e currículo

Mantenha os originais no diretório privado de materiais, fora do repositório. Para atualizar uma fotografia, prepare uma cópia WebP e revise o enquadramento, o fundo, rostos de terceiros e qualquer identificação visível. Remova EXIF, XMP e dados de localização antes de copiar o arquivo para `src/assets/profile/`. As páginas usam `Image` de `astro:assets` com dimensões intrínsecas, textos alternativos e variantes responsivas. O retrato da Home tem carregamento imediato e as fotos narrativas de Sobre mim têm carregamento tardio. Revise a aparência e a privacidade em uma prévia local antes de versionar os arquivos e a implementação dependente.

O currículo HTML completo usa os dados do perfil e de carreira e oferece impressão nativa. Os dois PDFs públicos em `public/resume/` são os modelos compactos de Perfil Geral vindos do gerador privado. O cabeçalho combina a titulação e o direcionamento profissional pretendido em um único subtítulo localizado. O resumo e a formação mantêm a graduação em Engenharia de Software em andamento, com previsão de conclusão em julho de 2027.

Gere e valide novas cópias no gerador privado. Revise o texto selecionável, as páginas, os links, os metadados e o contato público autorizado. Compare o SHA-256 ao promover os dois PDFs e preserve o endereço de cada download. Os originais Word e as duas versões portuguesas anteriores ficam no acervo privado. Os PDFs anteriores estão em `curriculum/archive/phase-7a3/`, relativo à raiz do acervo. As outras versões, o código do gerador e o painel ficam fora do repositório e do build público.

Os links para o repositório externo de certificados foram retirados enquanto a revisão de privacidade estiver pendente. A retirada dos links não elimina eventuais exposições no repositório externo nem no histórico Git.

## Adicionar um projeto

1. Crie um arquivo `.md` em `src/content/projects/`. Use um nome único, em minúsculas, com hífens e sem acentos, como `analise-numerica.md`. O nome gera o endereço `/projects/analise-numerica/`. Preserve o nome após publicar a URL.
2. Preencha o frontmatter, o bloco YAML entre as duas linhas `---`. Use o estudo [Personal Portfolio](../src/content/projects/personal-portfolio.md) como referência.
3. Escreva o corpo em Markdown. Comece as seções com `##`, pois o layout já define o título principal. Apresente objetivo e autoria quando confirmada, depois decisões técnicas, evidências, limitações e próximos passos. Identifique funcionalidades implementadas e planejadas. Qualifique métricas com o ciclo ou cenário medido e omita números sem origem verificável.
4. Execute `npm.cmd run check` e `npm.cmd run build`. Confira o catálogo, o estudo de caso e a Home se o projeto estiver em destaque.

| Campo | Requisito |
| --- | --- |
| `title`, `description`, `category` | Textos obrigatórios. A descrição aparece no catálogo e nos metadados. Use `category` para a área principal e `secondaryCategory` para complementar no estudo. |
| `subtitle` | Texto opcional exibido na página individual. |
| `technologies` | Liste as tecnologias usadas, com as quatro principais primeiro. O card mostra até quatro e a página individual mostra a lista completa. |
| `status` | Use um estado de `src/content.config.ts`, como `Em desenvolvimento`, `Protótipo funcional` ou `MVP técnico experimental`. |
| `order` | Inteiro positivo opcional. Menores valores vêm primeiro. Empates usam o slug e entradas sem ordem ficam no fim. |
| `featured` | Opcional. Use `true` para incluir o projeto nos destaques da Home e na lista do currículo HTML. Ambos seguem `order`. |
| `repository` | URL HTTPS opcional do repositório oficial no GitHub. Confirme que o acesso é público antes de registrar o endereço. |
| `links` | Lista opcional de objetos com `label` e `url` HTTPS para demonstrações, documentação e repositórios autorizados. |

A Content Collection valida os metadados no build. O catálogo lê a coleção, e `getStaticPaths()` gera automaticamente a página de cada entrada.

Ao adotar uma nova marca, edite `title` e, se necessário, `subtitle` e `description`. Preserve o nome do arquivo Markdown, que define o slug, e atualize `repository` apenas se o endereço oficial mudar. O título provisório, o slug e o repositório são independentes.

## Metadados públicos do GitHub

O filtro Área deriva de `category` e `secondaryCategory`, preserva `order` e exibe todos os projetos quando o JavaScript está desabilitado. Os estados editoriais continuam no Markdown.

Execute `npm.cmd run github:update` na raiz para consultar a API REST sem token. A lista explícita em `src/lib/github-metadata.ts` autoriza `lucianofisica/tioluphd`, `lucianofisica/OrionProjetoEstudo-MMGD`, `lucianofisica/supermarket-app`, `lucianofisica/planilhasAutomatizadas` e `lucianofisica/personal-portfolio`. Para acrescentar um repositório público autorizado, inclua sua identificação nessa lista e a URL canônica no frontmatter do projeto. Revise o diff do snapshot após cada coleta.

`src/data/github-projects.json` guarda `repositories`, indexado por `owner/repo` em minúsculas. Cada entrada registra URL, linguagem principal, bytes por linguagem, licença SPDX identificada, datas de atualização e último push do repositório, releases públicas, arquivamento e data de coleta em UTC. O build valida e lê esse JSON local. A interface mostra a release pública mais recente quando disponível. Os percentuais são calculados pelos bytes detectados pelo GitHub e arredondados para exibição. Eles descrevem o código do repositório. As datas de atualização e push tampouco medem contribuições individuais.

Cada requisição tem tempo limite de oito segundos. Falhas transitórias mantêm a última entrada válida e a sua data de coleta. Uma resposta 404, uma identidade divergente ou visibilidade não pública remove a entrada. O script distingue 403 comum de limite primário ou secundário. Quando o limite é atingido, preserva os dados restantes e encerra as consultas daquela execução. Uma coleta parcial retorna código diferente de zero e grava as alterações válidas por substituição atômica. A automação da coleta fica para a Fase 7. [Documentação dos limites da API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

## Imagens e arquivos

O `BaseLayout.astro` inclui um único Lightbox. Em páginas Astro, envolva a miniatura de conteúdo com `ImageExpansionLink.astro` e aponte seu `href` para o arquivo integral aprovado. Sem conteúdo no slot, o componente gera a ação textual “Ampliar imagem”. Use `figure` e `figcaption` quando houver legenda ou crédito, pois o diálogo também os exibe. Deixe logotipos e imagens decorativas fora desse padrão.

Em estudos de caso Markdown, vincule as imagens de conteúdo ao arquivo integral, por exemplo `[![Descrição informativa](/images/projeto.webp)](/images/projeto.webp)`. O contêiner do estudo já usa `data-image-lightbox-content`. Reutilize essa marcação no Technical Blog e no Computational Lab quando renderizarem conteúdo Markdown com imagens. O link continua funcional com JavaScript desabilitado.

Adicione imagens públicas autorizadas em `public/images/` quando houver material real. No estudo de caso, use Markdown, como `![Descrição informativa da imagem](/images/nome-do-projeto.png)`. Revise direitos de uso e metadados de privacidade antes de adicionar imagens, PDFs ou outros arquivos. Use links internos a partir da raiz e mantenha o catálogo utilizável sem imagens.
