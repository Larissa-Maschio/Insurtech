# Implantação na Vercel

O arquivo [`vercel.json`](../vercel.json) define dois serviços no mesmo domínio:

| Serviço | Origem | Caminho público |
| --- | --- | --- |
| `backend` | `backend/` (NestJS) | `/api/*` |
| `frontend` | `frontend/` (Vite) | `/*`, depois da regra da API |

O frontend é uma SPA. A reescrita **dentro** do serviço `frontend` entrega `index.html` para URLs abertas diretamente, como `/conta/apolices`. A API já usa o prefixo `/api`, que a Vercel mantém ao encaminhar a requisição ao backend.

Não há `bindings`: as chamadas do React são feitas pelo **navegador** para `/api` no mesmo domínio. O backend não faz chamadas HTTP ao serviço frontend; ele usa sua URL pública apenas para montar links de e-mail e checkout. Bindings são destinados a chamadas HTTP entre serviços executadas no servidor.

## Preparar o projeto

1. Na Vercel, escolha o framework **Services** para este projeto e deixe a raiz do repositório como diretório raiz. A configuração de cada serviço está em `vercel.json`.
2. Configure as variáveis de ambiente abaixo no projeto, nos ambientes em que deseja implantar. Não copie `backend/.env.example` para a Vercel: ele contém valores apenas para desenvolvimento local.
3. Prepare um **MySQL externo**, acessível pelo backend da Vercel. O MySQL do `docker-compose.yml` só existe no computador local. Execute `npm run db:deploy --prefix backend` e `npm run db:seed --prefix backend` a partir de um terminal com `DATABASE_URL` apontando para o banco externo. Defina `SEED_ADMIN_PASSWORD` com uma senha nova antes do seed; a senha de demonstração do README não deve ser usada em produção.
4. Implante e confira `/api/health`, `/api/docs`, a página inicial e uma rota direta do React como `/cotacao`.

### Variáveis necessárias para a API

| Variável | Valor esperado |
| --- | --- |
| `DATABASE_URL` | URL do MySQL externo com acesso permitido a partir da Vercel |
| `JWT_ACCESS_SECRET` | Segredo aleatório com pelo menos 16 caracteres |
| `PAYMENT_WEBHOOK_SECRET` | Segredo aleatório com pelo menos 16 caracteres |
| `CRON_SECRET` | Segredo aleatório longo; a Vercel o envia para o cron no header `Authorization` |
| `BLOB_READ_WRITE_TOKEN` | Injetado ao conectar um Blob **privado** ao projeto; necessário para documentos de sinistro |
| `NODE_ENV` | `production` no ambiente de produção |
| `FRONTEND_URL` e `API_URL` | Origem HTTPS pública do projeto, sem barra final, por exemplo `https://seu-dominio.com` |

Se `FRONTEND_URL` e `API_URL` não forem definidos, o backend usa `https://` + `VERCEL_URL` quando a Vercel expõe essa variável do sistema. Configure as URLs explicitamente para usar um domínio próprio. O frontend mantém suas requisições relativas a `/api`; `VITE_API_PROXY` só serve ao Vite local.

Não habilite `ENABLE_DEV_TOOLS` em produção. `IMEI_PROVIDER=mock` permite demonstrar a cotação sem fornecedor externo, mas não é uma consulta real de IMEI. `PAYMENT_GATEWAY=mock` gera pagamentos fictícios; como as ferramentas de simulação ficam desabilitadas em produção, esse modo não completa uma contratação pública. Para testar o fluxo completo na Vercel, é necessário configurar o Mercado Pago em sandbox e seu webhook público, ou definir outro fluxo de demonstração separado.

### Cobrança mensal

Na Vercel, o agendamento dentro do processo NestJS é desativado. O cron do `vercel.json` chama `GET /api/cron/billing` às **06:00 UTC** em implantações de produção. A rota exige `Authorization: Bearer <CRON_SECRET>` e executa a mesma rotina diária usada localmente. Configure `CRON_SECRET` antes da implantação; sem ele, a rota responde 401 e a renovação não ocorre.

### Documentos de sinistro

Em desenvolvimento, os documentos ficam em `backend/storage/`. Na Vercel, novos documentos são gravados em um **Vercel Blob privado**. Crie o armazenamento privado e conecte-o ao projeto para injetar `BLOB_READ_WRITE_TOKEN`. O download continua passando pela API autenticada, que confirma dono/admin e envia `Cache-Control: private, no-store`. Não use um Blob público para boletins de ocorrência ou documentos de identidade. Documentos locais antigos não são migrados automaticamente para Blob.

**Limite de upload:** a API e o formulário aceitam até 5 MB por arquivo e até cinco arquivos por envio. A Vercel limita o corpo total de uma função a **4,5 MB por padrão**, portanto um arquivo de 5 MB ou um lote maior retornará 413 antes de chegar ao NestJS. Para manter a regra atual em produção, ative a opção beta de corpo de até 20 MiB com `VERCEL_SUPPORT_LARGE_REQUEST_BODY=1` e memória Performance de 4 GB, conforme a documentação da Vercel; mesmo assim, cinco arquivos de 5 MB ultrapassam 20 MiB. Se não usar essa opção, reduza o tamanho dos arquivos antes de enviar. Esse limite precisa ser decidido e ajustado no produto antes de liberar o envio de documentos em produção.

## Validar localmente

Com as variáveis e dependências configuradas, `vercel dev -L` executa os serviços sem autenticação na Vercel. O build local (`npm run build` em `backend/` e `frontend/`) verifica o código, mas não substitui um deploy de prévia: o roteamento de serviços e o acesso ao MySQL externo precisam ser conferidos na Vercel.
