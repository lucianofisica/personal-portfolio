# Personal Portfolio

Portfólio profissional, acadêmico, científico e tecnológico de Luciano J. R. B. Júnior. O projeto também serve como prática de Engenharia de Software, com entregas incrementais e decisões documentadas.

O código-fonte fica no [repositório público oficial](https://github.com/lucianofisica/personal-portfolio), na branch `main`. A política de validação, commits e sincronização está em [AGENTS.md](AGENTS.md#versionamento).

## Stack e pré-requisitos

- Astro com geração estática, TypeScript strict, HTML semântico e CSS nativo com tokens.
- Node.js 24.x, npm 12.x e Git. A instalação usa o `package-lock.json`.

## Executar no PowerShell

| Comando | Para que serve |
| --- | --- |
| `npm.cmd ci` | Instala as versões do lockfile. |
| `npm.cmd run dev` | Inicia o servidor de desenvolvimento, com atualização ao salvar. |
| `npm.cmd run check` | Verifica os tipos em arquivos `.astro` e TypeScript. |
| `npm.cmd run build` | Gera os arquivos de produção em `dist/`. |
| `npm.cmd run preview` | Serve localmente o resultado do último build. |
| `npm.cmd run github:update` | Atualiza manualmente o snapshot público do GitHub. |

Abra o endereço indicado no terminal após iniciar `dev` ou `preview`. Para a prévia, rode o build primeiro e execute-o novamente após mudar os arquivos que deseja conferir.

Se um servidor de desenvolvimento aberto antes da configuração da coleção mostrar o catálogo vazio, encerre essa instância no terminal e inicie `npm.cmd run dev` na pasta do projeto. A inicialização sincroniza a coleção.

O portfólio inclui Home, Sobre mim, catálogo com cinco estudos de caso, Pesquisa, Currículo, Contato e Central de links, com temas Sistema, Claro e Escuro. Consulte o [guia de conteúdo](docs/CONTENT_GUIDELINES.md) para editar o perfil ou adicionar projetos. O endereço padrão de desenvolvimento é `http://localhost:4321`.

As Fases 5A e 5B estão concluídas e aprovadas. O catálogo filtra por área e os estudos de caso mostram a composição das linguagens com base no snapshot versionado da API REST do GitHub. A próxima etapa prevista é a Fase 6 — Internationalization. [Gerenciamento de conteúdo](docs/CONTENT_GUIDELINES.md#metadados-públicos-do-github)

Na página `/resume/`, o currículo HTML oferece impressão em A4 e downloads em PDF. A versão compacta é voltada a tecnologia e dados. A completa reúne a trajetória profissional, acadêmica, científica e docente.

A URL oficial do domínio registrado está em `astro.config.mjs`. O desenvolvimento e a prévia servem os arquivos localmente e independem do domínio, do DNS e da Cloudflare.

Consulte o [contexto e a estratégia de publicação](docs/PROJECT_CONTEXT.md), o [Design System](docs/DESIGN_SYSTEM.md), o [estado atual](docs/PROJECT_STATUS.md) e o [roadmap](docs/ROADMAP.md).
