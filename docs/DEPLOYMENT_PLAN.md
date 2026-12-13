# Fase 7B — Plano de infraestrutura e publicação

Arquitetura da Fase 7B e preparação local da Fase 7C.1 aprovadas. A revisão partiu do commit `ae23637279a927c8d4bf96f7bfad089f21b34619`. A publicação terá autorização própria.

## Diagnóstico da Fase 7B

| Verificação | Resultado |
|---|---|
| Portfólio | Node.js `24.18.1`, npm `12.2.1`, Astro `7.4.14`, saída estática, lockfile versionado |
| Validação | `npm.cmd run check` sem diagnósticos, cinco testes simulados da integração GitHub passaram, `npm.cmd run build` gerou 26 páginas |
| Saída pública | 96 arquivos, 5.407.772 bytes no total, maior arquivo com 498.982 bytes. Contém 24 páginas indexáveis, duas páginas de erro e os dois PDFs compactos com bytes iguais aos do gerador |
| SEO | Canonical no domínio oficial, idioma HTML e alternates recíprocos conferidos nos 12 pares. As duas páginas de erro têm `noindex` e ficam fora dos pares |
| Saída privada | 28 arquivos, 1.124.357 bytes no total, maior arquivo com 89.252 bytes. Inclui painel, manifesto, 12 HTMLs de currículo e 12 PDFs |
| Gerador | O manifesto registra o commit dos dados e as versões das ferramentas da geração. Comandos locais `npm.cmd run generate`, `npm.cmd run validate` e `npm.cmd run preview`. Os arquivos gerados são servidos sem configuração de ambiente |
| Isolamento | A conferência dos caminhos de ambos os builds encontrou somente os arquivos esperados. Os HTMLs públicos estão sem links para Certificates ou referências aos diretórios privados. O build Astro usa o snapshot GitHub versionado. Node, Chromium e o servidor local servem ao desenvolvimento ou à geração |

Os dois conjuntos cabem no Workers Free. A compatibilidade HTTP com a Cloudflare e os controles de acesso serão validados na futura publicação. [Static Assets](https://developers.cloudflare.com/workers/static-assets/) · [Limites](https://developers.cloudflare.com/workers/platform/limits/)

## Arquitetura aprovada

| Domínio | Worker | Origem estática | Publicação |
|---|---|---|---|
| `lucianojrbjunior.dev.br` | `personal-portfolio` | `dist/` do Astro | Workers Builds a partir de `main` no GitHub |
| `admin.lucianojrbjunior.dev.br` | `portfolio-resume-private` | `dist/` validado do gerador | Wrangler manual, após validação do Access, a partir do projeto separado |

O [`wrangler.jsonc` público](../wrangler.jsonc) serve `./dist` sem script Worker. A data de compatibilidade é `2026-12-13`, data da implementação local. Os campos `workers_dev` e `preview_urls` ficam desabilitados. O domínio personalizado será associado no dashboard na fase de publicação. A ausência de `route` e `routes` no arquivo permite a gestão pelo dashboard. O painel terá configuração independente e previews também desabilitados. [Configuração de assets](https://developers.cloudflare.com/workers/static-assets/binding/) · [Gestão de rotas pelo dashboard](https://developers.cloudflare.com/workers/wrangler/configuration/#source-of-truth) · [Configuração de previews](https://developers.cloudflare.com/workers/previews/custom-domains/)

### Site público

- O Astro preserva os caminhos com barra final das páginas servidas por `index.html` e as URLs diretas dos PDFs. O `postbuild` copia `dist/en/404/index.html` para `dist/en/404.html`, com a página portuguesa em `dist/404.html`. O Static Assets usa o `404.html` mais próximo para retornar HTTP 404. Valide em Wrangler ou na Cloudflare a busca de páginas e assets inexistentes nos dois idiomas e o acesso direto a `/en/404/` após a cópia. [Roteamento HTML](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/) · [Fallback estático por diretório](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)
- Use o certificado gerenciado. Após verificar a emissão, redirecione HTTP para HTTPS. O domínio raiz é o único canonical. Se `www` for desejado ou já receber tráfego, use DNS proxied e uma Single Redirect restrita a esse hostname, preservando caminho e query, com 301 após teste. O redirecionamento dispensa um terceiro Worker. [Custom Domains e certificados](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) · [Redirecionamento de www](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/)
- O [`_headers` público](../public/_headers) declara `nosniff`, política de referrer e proteção contra enquadramento. Apenas assets versionados de `/_astro/` recebem cache longo. HTML e PDFs de URL estável usam o padrão de revalidação e ETag da plataforma. A configuração dispensa CSP nesta etapa. Valide os headers e os comportamentos de interface no domínio final. [Headers para Static Assets](https://developers.cloudflare.com/workers/static-assets/headers/)
- O `postbuild` gera `sitemap.xml` a partir dos 24 canonicals já renderizados e `robots.txt` com o endereço absoluto do sitemap. Páginas de erro, assets, PDFs e o hostname privado ficam fora do sitemap. Os alternates seguem no HTML. [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

### CI/CD público

**Escolha: Workers Builds.** A integração nativa com GitHub reúne o build e o deploy em um fluxo. GitHub Actions oferece mais controle sobre jobs, ambientes e aprovações, mas exigiria um workflow e a gestão de uma credencial de deploy no GitHub. Use apenas Workers Builds no início. [Configuração do Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [GitHub Actions para Workers](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)

Após a autorização de publicação e com a configuração aprovada em `main`, abra **Workers & Pages → personal-portfolio → Settings → Builds → Connect** (ou selecione **Import a repository** ao criar o Worker). Autorize o app da Cloudflare somente para `lucianofisica/personal-portfolio`. Preencha os campos antes de iniciar o primeiro build de produção e mantenha desabilitada a opção **Builds for non-production branches**. Use a credencial gerenciada pela integração. [Integração Git](https://developers.cloudflare.com/workers/ci-cd/builds/) · [Branches](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) · [Permissões](https://developers.cloudflare.com/workers/authorization/workers/)

| Campo | Valor |
|---|---|
| Worker name | `personal-portfolio` |
| Production branch | `main` |
| Root directory | `/` (raiz do repositório) |
| Build Variables | `NODE_VERSION=24.18.1` e `SKIP_DEPENDENCY_INSTALL=1` |
| npm | `npm@12.2.1`, já fixado em `package.json` |
| Build command | `node --version && test "$(npm --version)" = "12.2.1" && npm ci && npm run check && node --test scripts/update-github-metadata.test.mjs && npm run build` |
| Deploy command | `npx --yes wrangler@4.173.1 deploy --config wrangler.jsonc` |

`npm ci` é a única instalação das dependências do projeto. Wrangler `4.173.1` é a versão proposta para o comando de publicação e será baixada sob demanda pelo executor de CI, fora do manifesto e do lockfile do site. A CLI não foi instalada ou executada na Fase 7C.1. A instalação usa o registro npm, e o build da aplicação usa o snapshot local sem consultar a API do GitHub. Agendamento de `github:update` fica para etapa posterior. [Versões e instalação](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/) · [Wrangler no npm](https://www.npmjs.com/package/wrangler/v/4.173.1)

Após a delegação e a criação do Worker, abra **Settings → Domains & Routes → Add → Custom Domain** e informe `lucianojrbjunior.dev.br`. Confirme a emissão do certificado, mantenha **Worker URL** e **Preview URLs** desabilitados e execute o checklist HTTP. [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

### Painel privado

1. Prepare um repositório GitHub privado separado para o código do gerador e sua configuração. Registre o SHA completo de origem em cada geração e confira o manifesto. Gere e valide localmente com a fonte no commit escolhido. Mantenha currículos e dados administrativos fora do Git público e os arquivos gerados fora do histórico do repositório privado por padrão. Envie à Cloudflare apenas os 28 arquivos do artefato validado. O acervo e o checkout público ficam fora da raiz de publicação.
2. Faça o primeiro deploy do `portfolio-resume-private` com HTML, PDF e manifesto sintéticos, sem dados pessoais, nos mesmos caminhos relativos das rotas protegidas. Configure **Access no Worker individual, All traffic** (destino `worker`), cobrindo produção e previews, inclusive ativos estáticos e caminhos diretos. O portfólio público permanece fora dessa política. Confira a configuração efetiva no dashboard, incluindo a ausência de regras por hostname mais específicas com autorização mais ampla. [Access no Worker](https://developers.cloudflare.com/workers/configuration/cloudflare-access/)
3. Autorize apenas a identidade individual do proprietário em uma política `Allow` por e-mail exato. Use um IdP autenticado e MFA resistente a phishing por credencial WebAuthn compatível, como passkey ou chave de segurança. Valide o MFA em uma nova sessão e inicie com sessão de aplicação de 4 horas. Ajuste a sessão do IdP/SSO se for necessário exigir novo desafio após expiração. Confirme o caminho de recuperação da conta antes da publicação. [MFA](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/mfa-requirements/) · [Sessões e logout](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/)
4. Vincule `admin` ainda com dados sintéticos e passe todos os testes do checklist. Prepare `_headers` com `Cache-Control: private, no-store` em toda a saída privada e confira que a zona não aplica cache forçado ao hostname. Use `X-Frame-Options: SAMEORIGIN` para manter o iframe de prévia e `X-Robots-Tag: noindex, nofollow` como sinal aos indexadores. Teste o visualizador PDF no navegador. Static Assets pode responder a `Range` com arquivo completo em HTTP 200, suficiente para os PDFs medidos, desde que o fluxo real seja validado. [Headers](https://developers.cloudflare.com/workers/static-assets/headers/) · [Limitações de Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
5. Publique os documentos reais apenas após os testes autenticados e negativos com material inofensivo. Mantenha o envio privado manual no início. Se Access, MFA ou o plano gratuito não puderem ser confirmados, mantenha o painel em loopback. A publicação do portfólio segue separadamente.

## Sequência operacional após aprovação

1. **Preparar o repositório.** Versionar a configuração pública, o ajuste estático de 404, sitemap, robots e headers. Validar o pipeline localmente. Guardar o estado DNS atual e registrar o commit aprovado.
2. **Adicionar o domínio à Cloudflare no plano Free.** Conferir os nameservers atribuídos no dashboard e comparar a zona importada com a atual. Reproduzir registros necessários, como MX, TXT de verificação, SPF, DKIM, DMARC, CAA e subdomínios já usados. Preservar o funcionamento do e-mail e o estado DNS-only dos serviços que exigem conexão direta.
3. **Delegar no Registro.br.** Identificar os NS e DS atuais e confirmar se o DNSSEC é gerenciado pelo provedor anterior ou pelo próprio Registro.br. Para DS de provedor externo, retirar a delegação DS antiga antes de trocar os NS e esperar sua retirada dos resolvedores. Se os servidores autoritativos forem do Registro.br, seguir a transição do modo DNS do registrador. Nesse modo o DNSSEC é automático e a publicação dos novos servidores leva pelo menos duas horas segundo o Registro.br. Informar somente os NS atribuídos na etapa anterior, pelo contato autorizado. [Registro.br — alteração dos servidores](https://registro.br/ajuda/gerenciamento-de-conta/) · [DNS gerenciado pelo Registro.br](https://registro.br/tecnologia/caracteristicas-tecnicas/) · [Cloudflare — migração com DNSSEC](https://developers.cloudflare.com/dns/zone-setups/full-setup/troubleshooting/)
4. **Verificar a ativação.** Conferir zona `Active`, delegação NS autoritativa e resolução por resolvedores públicos. Testar e-mail e registros preservados. Com a nova delegação estável, habilitar DNSSEC na Cloudflare, cadastrar no Registro.br o DS fornecido e validar a cadeia. [DNSSEC Cloudflare](https://developers.cloudflare.com/dns/dnssec/) · [DNSSEC Registro.br](https://registro.br/tecnologia/dnssec/dns-e-dnssec/)
5. **Vincular e publicar o site.** Criar o Worker público e associar o apex via Custom Domain, verificando registros preexistentes em conflito e a emissão do certificado. Conectar o repositório à integração pública e validar a primeira publicação. Usar a sequência privada em paralelo apenas com os arquivos sintéticos. O domínio permanece registrado no Registro.br.

## Checklist de segurança e funcionamento

Testes para a fase de publicação. Durante o planejamento, foram inspecionados somente os artefatos locais.

| Cenário | Critério para aprovar |
|---|---|
| Público sem cookies | HTTP 200 nas páginas canônicas e nos dois PDFs aprovados. Links bilíngues, sitemap, robots, certificado, redirecionamentos e headers conferidos |
| Erros públicos | URL inexistente em português e URL inexistente sob `/en/` retornam HTTP 404 e o idioma esperado. Conferir também arquivo ausente, URL direta da página de apoio e caminho do PDF completo antigo |
| Isolamento público | Somente dois PDFs autorizados. O manifesto privado, as prévias e os caminhos previsíveis das variantes privadas ficam indisponíveis, inclusive por URL direta |
| Admin sem sessão | Janela limpa com `GET`, `HEAD` e tentativa com `Range` nos arquivos de teste. Painel, manifesto, JS, CSS, HTML e PDF solicitados diretamente exigem login ou devolvem bloqueio sem bytes do documento |
| Identidade incorreta | Autenticação por outra conta não concede acesso a nenhuma URL administrativa |
| Identidade autorizada | MFA em nova sessão, abertura do painel e das 12 combinações, download por link, prévia no iframe e conteúdo protegido com `private, no-store` |
| Sessão encerrada ou expirada | Acessar `/cdn-cgi/access/logout`, aguardar a revogação e repetir as URLs diretas. Validar também expiração com sessão sintética curta. SSO do IdP pode iniciar outra sessão legítima. Cópias já baixadas permanecem no dispositivo |
| Hosts alternativos | Conferir lista de rotas, domínio personalizado, estado de `workers.dev`, previews personalizados e URLs de versão. Testar sem sessão cada endereço alternativo conhecido. Nenhum pode entregar o artefato |
| Cache após login | Repetir a URL de um documento acessado pelo proprietário em contexto independente sem sessão e confirmar bloqueio. Reexecutar a matriz depois do primeiro envio real e de mudanças de domínio ou política |

## Custos e limites

| Serviço | Limite ou condição verificada |
|---|---|
| Workers Free / Static Assets | Até 20.000 arquivos por versão de Worker e 25 MiB por arquivo. Requisições servidas diretamente como Static Assets são gratuitas e ilimitadas. Manter o cache nativo de assets, sem habilitar o produto Workers Cache. [Limites](https://developers.cloudflare.com/workers/platform/limits/) · [Preços](https://developers.cloudflare.com/workers/platform/pricing/) |
| Workers Builds Free | 3.000 minutos por mês, um build simultâneo e 20 minutos por build. [Limites do CI](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/) |
| GitHub Free | Actions em runners padrão hospedados pelo GitHub são gratuitas para repositórios públicos. Para repositórios privados no GitHub Free, a franquia é de 2.000 minutos por mês e 500 MB de armazenamento incluído para Actions. A opção proposta para o painel dispensa Actions. [Cobrança do GitHub Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions) |
| Access / Zero Trust Free | Até 50 usuários. O onboarding do Zero Trust pede meio de pagamento mesmo no Free. A Cloudflare informa que isso não gera cobrança no plano Free. A elegibilidade e o fluxo da conta precisam ser confirmados pelo proprietário no dashboard. [Plano gratuito](https://developers.cloudflare.com/changelog/post/2026-11-25-activate-pay-as-you-go-cli-mcp/) · [Cadastro](https://developers.cloudflare.com/cloudflare-one/setup/) |
| Execução dinâmica futura | Fora do desenho inicial. Workers Free permite 100.000 requisições dinâmicas por dia e 10 ms de CPU por invocação. O Workers Paid começa em US$ 5/mês, com cobrança por uso acima das franquias. [Preços](https://developers.cloudflare.com/workers/platform/pricing/) |

Estimativa incremental de hospedagem, DNS, HTTPS, Access e CI **US$ 0/mês e US$ 0/ano**, dentro dos limites Free. A renovação do domínio existente custa **R$ 40/ano** na tabela de um ano do Registro.br, equivalente a **aproximadamente R$ 3,33/mês** para orçamento. [Preço do domínio](https://registro.br/dominio/)

## Rollback, riscos e pendências

- **Site público:** registrar o SHA do Git e o ID da versão Cloudflare após cada publicação aprovada. Se a validação posterior falhar, restaurar a última versão aprovada em Deployments ou por Wrangler, conferir PDFs, canonical e 404 e corrigir a causa em `main` para que o próximo build não republique o problema. Se for a primeira versão e não houver uma anterior válida, retirar o vínculo público até corrigir. Alterações em regras, Access e DNS têm reversão separada. [Rollbacks de Workers](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
- **Painel privado:** em dúvida sobre a política ou a entrega de arquivos, retirar acessos externos, manter Access ativo e voltar a uma versão sintética ou remover o vínculo do domínio. Revogar sessões quando necessário e retestar os hosts alternativos antes de retomar. Publicar uma versão nova não recolhe documentos que já tenham sido baixados.
- **DNS:** manter cópia dos registros anteriores e a zona do provedor anterior durante a transição. Se for necessário reverter a delegação, coordenar o DS com as chaves correspondentes antes de restaurar os NS anteriores. Confirmar a resolução e o e-mail.
- **Pendências:** validar headers e HTTP 404 localizado na hospedagem, delegação e resolução DNS, certificado e redirecionamento HTTPS, proteção e MFA do painel com material sintético, uso do plano Free na conta e futura automação do snapshot. A revisão de privacidade de **Certificates** permanece separada. A retirada dos links públicos não elimina o acesso pelo repositório externo, histórico ou cópias anteriores.
