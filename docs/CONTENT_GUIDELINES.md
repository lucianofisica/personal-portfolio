# Gerenciamento de conteúdo

## Perfil e links profissionais

Edite `src/content/profile.ts` para atualizar nome, apresentação, formação, experiência, interesses e links. As páginas reutilizam esses dados. Cadastre apenas destinos confirmados com rótulo descritivo. Revise o texto junto com Luciano antes da publicação do site. Campos de currículo entram à medida que as informações públicas forem aprovadas.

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
