# Design System

## Conceito visual

O portfólio usa uma composição editorial. A Home prioriza o nome, a apresentação e os links, com um retrato secundário à direita a partir de `48rem` e abaixo da apresentação em telas estreitas. As fotos de Sobre mim acompanham os trechos de trajetória científica e interesses pessoais. As imagens usam bordas e raios dos tokens, dimensões intrínsecas e largura limitada pelo contexto. Os blocos de interesse e o catálogo se distribuem em colunas conforme o espaço. Uma linha de acento e o monograma LJ identificam o site. A fonte do sistema evita downloads e acompanha as convenções da plataforma.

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
- `Header` inclui o monograma e rotas reais com `aria-current`. Os links PT-BR e EN ficam ao lado do seletor de tema, depois da navegação na ordem visual e de teclado. Os controles passam para a linha seguinte em telas estreitas. O monograma usa Grid para centralizar as iniciais.
- `ThemeSwitcher` é um `<select>` com rótulo visível e opções Sistema, Claro e Escuro. Um script no início do documento lê a preferência antes da pintura. O seletor aplica mudanças imediatamente e grava a opção no `localStorage`.
- `ProjectSummary` usa a mesma hierarquia na Home e no catálogo. Categoria e status ficam acima do título, até quatro tecnologias aparecem no card e as ações identificam seus destinos. A grade acomoda três cards por linha quando há espaço. Os estudos de caso têm largura de leitura limitada e apresentam a lista completa de tecnologias, com estilos para Markdown, imagens, tabelas e blocos de código.
- Em Sistema, `color-scheme: light dark` deixa o navegador acompanhar a preferência do sistema sem um ouvinte JavaScript. `light-dark()` resolve as cores correspondentes. Com scripts desativados, o CSS continua seguindo o sistema. Com armazenamento bloqueado, o seletor funciona na página atual.

## Responsividade e acessibilidade

O contêiner, os espaços e o tamanho do título são fluidos. Preserve a leitura em 320, 375, 768, 1024, 1440 e 1920 px. Os links de ação e o seletor têm altura mínima de 44 px. Mantenha o foco visível, texto acessível para rótulos, hierarquia semântica de títulos e transições reduzidas quando o usuário pedir. A meta é WCAG 2.2 AA.

Sobre mim pode associar texto e fotografia lado a lado a partir de `48rem`. O Currículo usa duas colunas a partir de `60rem` apenas em tela, com experiência e formação antes de competências, cursos, idiomas e perfis na ordem de leitura. A impressão usa uma coluna em A4 e omite a navegação e as ações de download e impressão. Contato distribui e-mail e perfis em dois blocos quando há espaço.

Para adicionar uma página, crie sua rota em `src/pages/`, componha a partir de `BaseLayout`, use `.container` para alinhar o conteúdo e acrescente à navegação somente destinos funcionais. Revise teclado, contraste e legibilidade nos três modos.
