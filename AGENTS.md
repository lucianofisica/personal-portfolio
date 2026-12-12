# Instruções para o projeto

- Este repositório reúne o portfólio profissional, acadêmico e científico de Luciano J. R. B. Júnior. O projeto também documenta o aprendizado em Engenharia de Software.
- Use Astro estático, TypeScript strict, HTML semântico, CSS nativo com tokens e npm com lockfile. Introduza Markdown e Content Collections quando houver estudos de caso e React quando uma interação concreta justificar seu uso.
- Mantenha a interface em português do Brasil na raiz e em inglês sob `/en/`, com `lang` correspondente. Preserve as URLs existentes e os pares de tradução. Prefira inglês em nomes técnicos, caminhos e mensagens de commit.
- Mantenha o conteúdo separado da interface. Reutilize layout e componentes quando houver duplicação relevante. Preserve páginas responsivas e acessíveis.
- Consulte `docs/DESIGN_SYSTEM.md` ao alterar interface ou temas. Mantenha a URL oficial de produção em `astro.config.mjs` e use caminhos locais para navegação e recursos do site.
- Antes de editar, leia `docs/PROJECT_STATUS.md` e verifique o estado do Git. Preserve arquivos e alterações do usuário. Use `rtk` e `npm.cmd` no PowerShell local, com `npm.cmd ci`, `npm.cmd run dev`, `npm.cmd run check`, `npm.cmd run build` e `npm.cmd run preview` quando aplicáveis.
- Trabalhe no diretório do projeto e preserve configurações globais. Alterações de escopo, arquitetura ou fase, novos recursos remotos, hospedagem, deploy, DNS, domínios, serviços pagos, releases e tags exigem autorização própria.
- Use informações verificadas e aprovadas. Preserve dados privados e credenciais fora da interface, dos logs e do Git. Revise PDFs, dados e outros arquivos públicos antes de adicioná-los.
- Valide tipos, build e os comportamentos afetados. Registre os resultados, as pendências e decisões relevantes em `docs/PROJECT_STATUS.md`. Atualize README, contexto e roadmap quando a mudança afetar o que eles descrevem. Ao concluir uma fase, apresente um relatório para revisão do Luciano e do ChatGPT e aguarde aprovação para avançar.

## Versionamento

- O repositório oficial é `https://github.com/lucianofisica/personal-portfolio.git` (`origin`, público) e a branch principal é `main`.
- Tarefas autorizadas podem ser consolidadas em commits locais e enviadas ao repositório oficial sem solicitação individual. As permissões do ambiente continuam válidas. Use Conventional Commits em inglês e agrupe mudanças relacionadas.
- Inspecione o estado inicial do Git. Após implementar, revise o código, execute `npm.cmd run check`, os testes pertinentes e `npm.cmd run build` quando aplicável. Corrija falhas e atualize a documentação antes de prosseguir. Se uma validação obrigatória falhar, suspenda a publicação do código afetado.
- Revise o diff, selecione somente os arquivos da tarefa e revise o conteúdo staged, com atenção especial a segredos, dados privados e alterações independentes do usuário. Confirme o destino, faça o commit, envie e verifique o resultado. Evite commits vazios.
- Trabalhe diretamente em `main` para mudanças simples. Use branches específicas para trabalho complexo, arriscado ou experimental e preserve a versão estável. Experimentos só podem ser integrados após validação.
- Preserve o histórico e as alterações do usuário. Force push, reescrita de histórico publicado, reset destrutivo, exclusão de branches remotas ou repositórios e alterações de visibilidade estão fora desta autorização. Em falha de autenticação ou risco relevante, suspenda a operação afetada e solicite intervenção sem expor credenciais.
