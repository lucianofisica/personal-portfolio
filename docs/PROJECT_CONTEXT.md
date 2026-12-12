# Contexto do projeto

O portfólio conecta a atuação de Luciano José Rego Bezerra Júnior em Física, modelagem e Computação Científica à Engenharia de Software e a Dados. É uma plataforma pessoal de longo prazo, uma prática de Engenharia de Software e um futuro estudo de caso do próprio catálogo. Serve a recrutadores, equipes técnicas, pesquisadores, instituições e potenciais colaboradores.

## Decisões aprovadas

- O projeto Personal Portfolio é desenvolvido na pasta local `mywebsite`. O [repositório público oficial](https://github.com/lucianofisica/personal-portfolio) usa a branch `main`. A licença será definida com o proprietário.
- Astro é a base estática do projeto. As coleções de conteúdo, a renderização estática e a interatividade sob demanda atendem ao perfil editorial do portfólio com pouca configuração. Next.js com App Router foi avaliado, com valor didático para praticar React desde a fundação. React poderá entrar no Astro em ilhas para experimentos, filtros ou gráficos quando houver um caso concreto.
- Use TypeScript strict, HTML semântico, CSS nativo, tokens semânticos, npm e Git. Markdown e Content Collections entram com os estudos de caso. Dados estruturados devem ter uma fonte reutilizável. Backend, banco de dados, autenticação, CMS externo, containers, ferramentas de gráficos e dependências de interface serão reavaliados conforme os requisitos.
- A Atualização de Arquitetura 001 estabelece português do Brasil como único idioma inicial, na raiz e nas rotas sem prefixo. A Fase 6 acrescentará o inglês, com `/en/` como opção e preservação das URLs existentes em português. Até lá, a preparação consiste em separar conteúdo e apresentação, usar `lang="pt-BR"` e manter identificadores técnicos em inglês.
- O design é limpo e responsivo, com HTML semântico, foco visível, navegação por teclado, contraste adequado e WCAG 2.2 AA como meta. A Fase 1B estabelece os temas Claro, Escuro e Sistema, conforme o [Design System](DESIGN_SYSTEM.md).

## Escopo do produto

- **MVP:** Home, About, Projects e detalhe de projeto, Resume, Contact e Links. Usa conteúdo real, navegação enxuta, responsividade e SEO básico. O próprio Personal Portfolio é o primeiro estudo de caso. O currículo inicial em HTML usa dados confirmados. Versões para impressão e PDFs serão avaliados com o preenchimento do perfil.
- **Fases 3A e 3B:** planejar e revisar os conteúdos profissionais antes de implementar experiência, formação e competências ligadas a evidências. Variantes de currículo podem ser derivadas do mesmo conjunto de dados quando houver necessidade.
- **Complemento da Fase 3B:** a narrativa visual usa um retrato profissional na Home, um registro do Advances in Computational and Theoretical Physics (ACTP) 2026 na trajetória científica e uma foto tocando bateria em Além da ciência. A identidade apresenta o doutorado em Física e a graduação em Engenharia de Software como ampliação da trajetória em programação científica, iniciada em 2015. O currículo HTML é a apresentação principal e oferece impressão e downloads das duas versões aprovadas. Os registros do Encontro de Física de 2023 e do ACTP 2024 ficam reservados para a Fase 4. A foto coletiva depende do consentimento das pessoas retratadas.
- **Fase 3C e interatividade:** cinco estudos de caso usam a Content Collection, com títulos provisórios editáveis e slugs estáveis. A ordem e os destaques são editoriais, e o currículo HTML reaproveita a seleção. Filtros, visualizações e integração automatizada com a API oficial do GitHub ficam para a Fase 5. Dados editoriais locais mantêm o portfólio utilizável durante falhas externas.
- **Perfil acadêmico:** a Fase 4A organizou as fontes. A Fase 4B, concluída e aprovada, reúne trajetória, TIQNano, publicações, trabalhos acadêmicos, métodos, equações em MathML, eventos e extensão em `/research/`. O currículo HTML inclui a formação e as experiências complementares. O layout disponibiliza um Lightbox global para imagens de conteúdo. Use metadados verificados e distribua PDFs apenas com autorização.
- **Internacionalização futura:** traduções armazenadas e revisáveis, metadados localizados, alternância para páginas equivalentes e tratamento explícito de traduções ausentes.
- **Publicação:** revisão de privacidade, acessibilidade, dependências, SEO e desempenho, com Lighthouse próximo de 95 como meta inicial quando razoável. A estratégia aprovada está descrita abaixo.
- **Blog e laboratório:** Markdown, MDX, RSS e recursos editoriais conforme a demanda. Experimentos científicos devem explicar o método, fornecer referências e ter testes com soluções conhecidas, casos-limite e tolerâncias. Web Workers e WebAssembly dependem de medição e necessidade.
- **Evolução:** base de conhecimento, busca global, páginas Uses e Now e demais recursos entram quando houver conteúdo e demanda suficientes.

## Produção e hospedagem

A Atualização de Arquitetura 004 confirma `https://lucianojrbjunior.dev.br` como a URL oficial do projeto. O domínio foi contratado pelo Registro.br em 10/12/2026 por um ano. A ativação e a data de vencimento estão pendentes de confirmação no painel do registrador. O valor de `site` está em `astro.config.mjs`. O desenvolvimento em `http://localhost:4321` é independente de domínio, DNS e hospedagem.

A plataforma escolhida é a Cloudflare, preferencialmente com Workers Static Assets. O artefato `dist/` continua portável. A Atualização de Arquitetura 003 estabelece o versionamento no GitHub. A Fase 7 acrescentará CI/CD ao fluxo desenvolvimento → validação → commit → push → CI → build → CD → deploy. O pipeline deve prever instalação pelo lockfile, checagem de tipos, lint quando configurado, testes, build, deploy condicionado à aprovação das verificações, prévias quando úteis e rollback.

Imagens, fotos, PDFs, vídeos, gráficos, dashboards, equações, visualizações 3D, simulações e modelos de ML poderão ser adicionados conforme a demanda. Priorize execução no navegador quando adequada. YouTube poderá hospedar vídeos longos. Cloudflare R2 é candidato para arquivos maiores e datasets, após avaliação de limites e custos.

O objetivo é manter a infraestrutura gratuita sempre que possível. Registro e renovação do domínio são os únicos custos inicialmente previstos. Compras, recursos que possam gerar cobrança e publicação exigem autorização.

## Colaboração e integridade editorial

Luciano define escopo, fornece conteúdo, valida interfaces e aprova decisões importantes. ChatGPT colabora na análise técnica e Codex implementa, valida, documenta e explica as entregas. Cada fase significativa passa por revisão antes da próxima. Datas, experiências, publicações, resultados e métricas devem ser verificáveis. Conteúdo privado, credenciais, dados de terceiros e resultados não autorizados ficam fora do site.

A Atualização 003 autoriza commits e pushes de tarefas aprovadas ao repositório oficial, após validação e revisão das alterações. O fluxo e os limites estão em [AGENTS.md](../AGENTS.md#versionamento).
