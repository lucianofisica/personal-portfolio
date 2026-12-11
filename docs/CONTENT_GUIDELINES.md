# Gerenciamento de conteúdo

## Perfil e links profissionais

Edite `src/content/profile.ts` para atualizar nome, localização, apresentações, formação, interesses e links profissionais e acadêmicos. Atualize o campo `email` para alterar o `mailto:` nas páginas. Na formação, mantenha instituição, período, situação e previsão de conclusão quando aplicável. Área, tese e dissertação são opcionais. Cadastre apenas destinos confirmados com rótulo descritivo.

Edite `src/content/career.ts` para atualizar experiências profissionais e científicas, competências, idiomas e cursos. Use períodos explícitos para vínculos simultâneos e mantenha as atividades verificáveis. No Currículo, liste os vínculos ativos antes dos encerrados. Diferencie níveis autodeclarados, prática em projetos e conhecimentos em desenvolvimento. Para cadastrar um curso, informe título, instituição, ano e carga horária. Use a nota opcional para esclarecer a origem da formação.

A Home resume identidade e interesses e dá acesso a Projetos e Currículo. Sobre mim reúne a narrativa, os marcos acadêmicos e as fotos. Currículo concentra as informações profissionais e acadêmicas detalhadas. Projetos reúne catálogo e estudos de caso, Contato oferece canais de comunicação e Central de links organiza os perfis externos. A produção científica detalhada fica para a futura página Pesquisa.

## Fotografia e currículo

Mantenha os originais no diretório privado de materiais, fora do repositório. Para atualizar uma fotografia, prepare uma cópia WebP e revise o enquadramento, o fundo, rostos de terceiros e qualquer identificação visível. Remova EXIF, XMP e dados de localização antes de copiar o arquivo para `src/assets/profile/`. As páginas usam `Image` de `astro:assets` com dimensões intrínsecas, textos alternativos e variantes responsivas. O retrato da Home tem carregamento imediato e as fotos narrativas de Sobre mim têm carregamento tardio. Revise a aparência e a privacidade em uma prévia local antes de versionar os arquivos e a implementação dependente.

O currículo HTML em `/resume/` usa os dados do perfil e de carreira e oferece impressão nativa e downloads. Os dois PDFs públicos ficam em `public/resume/`. Consulte o FULL para conferir os fatos e o ZIP para organizar a versão orientada a tecnologia e dados. Compare cargos, datas e atividades com o perfil online e leve divergências ao proprietário. Gere as novas cópias em um diretório de revisão fora do repositório, confirme julho de 2027, use somente o e-mail público autorizado e retire contatos privados. Revise todas as páginas, o texto selecionável, os links e os metadados. Após a aprovação específica de cada revisão, substitua apenas o PDF correspondente e preserve o endereço de download. Os documentos Word originais permanecem no diretório privado.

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

## Imagens e arquivos

Adicione imagens públicas autorizadas em `public/images/` quando houver material real. No estudo de caso, use Markdown, como `![Descrição informativa da imagem](/images/nome-do-projeto.png)`. Revise direitos de uso e metadados de privacidade antes de adicionar imagens, PDFs ou outros arquivos. Use links internos a partir da raiz e mantenha o catálogo utilizável sem imagens.
