# Design System

## Conceito visual

O portfólio usa uma composição editorial. Na Home, o nome pode ocupar a largura do contêiner, enquanto a apresentação mantém linhas mais curtas. Os blocos de interesse e o catálogo se distribuem em colunas conforme o espaço. Uma linha de acento e o monograma LJ identificam o site. A fonte do sistema evita downloads e acompanha as convenções da plataforma.

## Paleta

| Função | Claro | Escuro |
| --- | --- | --- |
| Fundo | `#F8FAFC` | `#0D1117` |
| Superfície | `#FFFFFF` | `#161B22` |
| Texto principal | `#0F172A` | `#E6EDF3` |
| Texto secundário | `#475569` | `#8B949E` |
| Acento e foco | `#2563EB` | `#58A6FF` |
| Texto sobre o acento | `#FFFFFF` | `#0D1117` |
| Borda decorativa | `#E2E8F0` | `#30363D` |
| Borda de controles | `#68778B` | `#667488` |

## Tokens e CSS

- `src/styles/global.css` concentra os tokens semânticos em `:root`. Use tokens `--color-*` por função e preserve as duas variantes ao acrescentar uma cor.
- `--font-body` define a pilha de sistema. `--text-*` define a hierarquia, com escalas fluidas para corpo, destaque e título. `--measure` limita linhas de texto corrido.
- `--space-*` cobre espaçamentos recorrentes. `--gutter`, `--layout-width` e `--section-space` controlam margens, largura máxima e ritmo vertical.
- `--border` separa regiões. Para identificar um controle, use `--color-control-border`. `--radius`, `--shadow-raised`, `--transition-fast`, `--focus-ring` e `--focus-offset` padronizam interação.
- Deixe estilos específicos no bloco `<style>` do componente ou da página Astro. Use propriedades lógicas como `margin-inline` e `padding-block`.

## Componentes e temas

- `BaseLayout` define idioma, metadados, favicon, atalho de teclado para o conteúdo, cabeçalho e rodapé. Use `title`, `description` e o slot para o conteúdo.
- `Header` inclui o monograma e rotas reais com `aria-current`. Flexbox organiza o cabeçalho no desktop. Em telas estreitas, Grid coloca a navegação em uma linha própria, e os links quebram linha conforme o espaço disponível. O monograma usa Grid para centralizar as iniciais.
- `ThemeSwitcher` é um `<select>` com rótulo visível e opções Sistema, Claro e Escuro. Um script no início do documento lê a preferência antes da pintura. O seletor aplica mudanças imediatamente e grava a opção no `localStorage`.
- `ProjectSummary` usa a mesma hierarquia na Home e no catálogo. Categoria e status ficam acima do título, tecnologias aparecem como uma lista e ações identificam seus destinos. Os estudos de caso têm largura de leitura limitada e estilos para Markdown, imagens, tabelas e blocos de código.
- Em Sistema, `color-scheme: light dark` deixa o navegador acompanhar a preferência do sistema sem um ouvinte JavaScript. `light-dark()` resolve as cores correspondentes. Com scripts desativados, o CSS continua seguindo o sistema. Com armazenamento bloqueado, o seletor funciona na página atual.

## Responsividade e acessibilidade

O contêiner, os espaços e o tamanho do título são fluidos. Preserve a leitura em 320, 375, 768, 1024, 1440 e 1920 px. Os links de ação e o seletor têm altura mínima de 44 px. Mantenha o foco visível, texto acessível para rótulos, hierarquia semântica de títulos e transições reduzidas quando o usuário pedir. A meta é WCAG 2.2 AA.

Para adicionar uma página, crie sua rota em `src/pages/`, componha a partir de `BaseLayout`, use `.container` para alinhar o conteúdo e acrescente à navegação somente destinos funcionais. Revise teclado, contraste e legibilidade nos três modos.
