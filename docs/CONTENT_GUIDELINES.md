# Gerenciamento de conteúdo

## Perfil e links profissionais

Edite `src/content/profile.ts` para atualizar nome, localização, apresentações, formação, interesses e links profissionais e acadêmicos. Atualize o campo `email` para alterar o `mailto:` nas páginas. Na formação, mantenha instituição, período, situação e previsão de conclusão quando aplicável. Área, tese e dissertação são opcionais. Cadastre apenas destinos confirmados com rótulo descritivo.

Edite `src/content/career.ts` para atualizar experiências profissionais e científicas, competências, idiomas e cursos. Use períodos explícitos para vínculos simultâneos e mantenha as atividades verificáveis. O componente de experiências usa os mesmos dados em versão resumida no Sobre mim e detalhada no Currículo. Diferencie níveis autodeclarados, prática em projetos e conhecimentos em desenvolvimento. Para cadastrar um curso, informe título, instituição, ano e carga horária. Use a nota opcional para esclarecer a origem da formação.

## Fotografia e currículo

Quando a foto do ACTP 2026 estiver disponível, preserve o original fora do Git e prepare uma cópia WebP dimensionada para a web. Revise informações visíveis no crachá, remova metadados desnecessários e declare dimensões e texto alternativo informativo ao incorporar a imagem ao Sobre mim.

O currículo HTML em `/resume/` usa os dados do perfil e de carreira e oferece a impressão nativa do navegador. Para publicar versões compacta e completa em PDF, revise a previsão de julho de 2027, o e-mail público, a paginação, a legibilidade e os metadados. Remova dados privados e peça aprovação específica de cada PDF antes de adicionar o arquivo e seu link. Mantenha os documentos Word originais fora do repositório.

## Adicionar um projeto

1. Crie um arquivo `.md` em `src/content/projects/`. Use um nome único, em minúsculas, com hífens e sem acentos, como `analise-numerica.md`. O nome gera o endereço `/projects/analise-numerica/`. Preserve o nome após publicar a URL.
2. Preencha o frontmatter, o bloco YAML entre as duas linhas `---`. Use o estudo [Personal Portfolio](../src/content/projects/personal-portfolio.md) como referência.
3. Escreva o corpo em Markdown. Comece as seções com `##`, pois o layout já define o título principal. Inclua apenas as seções para as quais há conteúdo verificado.
4. Execute `npm.cmd run check` e `npm.cmd run build`. Confira o catálogo, o estudo de caso e a Home se o projeto estiver em destaque.

| Campo | Requisito |
| --- | --- |
| `title`, `description`, `category` | Textos obrigatórios. A descrição aparece no catálogo e nos metadados. |
| `technologies` | Lista obrigatória com pelo menos uma tecnologia usada. |
| `status` | `Em desenvolvimento`, `Concluído` ou `Arquivado`. |
| `featured` | Opcional. Use `true` para destacar na Home. |
| `repository` | URL HTTPS opcional do repositório oficial no GitHub. Aparece no catálogo e no estudo de caso. |
| `links` | Lista opcional de objetos com `label` e `url` HTTPS para demonstrações, documentação e repositórios autorizados. |

A Content Collection valida os metadados no build. O catálogo lê a coleção, e `getStaticPaths()` gera automaticamente a página de cada entrada.

## Imagens e arquivos

Adicione imagens públicas autorizadas em `public/images/` quando houver material real. No estudo de caso, use Markdown, como `![Descrição informativa da imagem](/images/nome-do-projeto.png)`. Revise direitos de uso e metadados de privacidade antes de adicionar imagens, PDFs ou outros arquivos. Use links internos a partir da raiz e mantenha o catálogo utilizável sem imagens.
