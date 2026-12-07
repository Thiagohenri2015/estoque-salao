# Armário de Produtos – Salão

Sistema para a secretária registrar **retirada, devolução e entrada** de produtos de cabelo,
saber **quem pegou/devolveu e a que horas**, e imprimir relatórios e a lista do armário.

## Telas

### Login

![Tela de login](docs/tela-login.png)

### Início

![Tela inicial com as ações de retirar, devolver e dar entrada](docs/tela-inicio.png)

## Como rodar
1. Instale o Node.js 18+ (https://nodejs.org).
2. Na pasta do projeto:
   ```
   npm install
   cp .env.example .env      (no Windows: copy .env.example .env)
   npm run seed              (cria a secretária e produtos de exemplo)
   npm start
   ```
3. Abra http://localhost:3000
   - Usuário: `secretaria`  Senha: `salao123`  → **troque em "Trocar senha"** no primeiro acesso.
4. Edite o `.env` e coloque uma frase longa e secreta em `SESSION_SECRET`.

## Acesso por link externo
- **Rápido (teste):** `npx cloudflared tunnel --url http://localhost:3000` gera um link https.
  O computador do salão precisa ficar ligado com o sistema rodando.
- **Permanente:** hospede em Railway, Render (com disco persistente), Fly.io ou um VPS.
  O banco é o arquivo `data/salao.db` — mantenha-o em disco persistente e faça backup.
- Com https, ponha `COOKIE_SECURE=true` no `.env`.

## Estrutura (MVC)
```
server.js                      inicia o app (helmet, sessão, middlewares, rotas)
src/config/                    banco (SQLite) e configurações
src/routes/                    uma rota por assunto (auth, produto, movimentacao, relatorio)
src/controllers/               regras de cada tela
src/models/                    acesso ao banco (Operador, Produto, Movimentacao)
src/middlewares/               login obrigatório, mensagens, erros
src/views/layouts/             molduras: principal, login, impressão
src/views/partials/            peças reutilizadas (menu, avisos, tabela, quantidade)
src/views/<assunto>/           uma pasta por tela: auth, dashboard, produtos, movimentacoes, relatorios
public/                        css e js
scripts/seed.js                dados iniciais
```
