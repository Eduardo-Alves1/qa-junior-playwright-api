# Testes de API com Playwright (QA Junior)

Este projeto é uma suíte simples de testes automatizados para a API pública GoRest.
Os testes criam um usuário, conferem os dados, atualizam e depois apagam esse usuário. Nada complicado.

## Pré-requisitos
- Node.js 18 ou superior
- npm
- Um token de acesso válido da GoRest (gratuito). Você consegue em https://gorest.co.in/

## Configuração
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Crie um arquivo `.env` na raiz do projeto com o seu token:
   ```env
   ACCESS_TOKEN=seu_token_aqui
   ```
   Dica: não compartilhe esse token e evite versionar o `.env`.

## Como rodar
- Rodar toda a suíte:
  ```bash
  npx playwright test
  ```
- Abrir o relatório dos testes (após a execução):
  ```bash
  npx playwright show-report
  ```
- Rodar um arquivo específico:
  ```bash
  npx playwright test tests/get.spec.js
  ```
- Rodar um projeto específico (respeita a ordem definida):
  ```bash
  npx playwright test -p post
  npx playwright test -p get
  npx playwright test -p put
  npx playwright test -p delete
  ```

## O que cada teste faz
- `tests/post.spec.js`: cria um usuário novo e guarda o id em `tests/data/context.json` para usar nos outros testes.
- `tests/get.spec.js`: busca a lista de usuários e também tenta buscar o usuário recém-criado.
- `tests/put.spec.js`: atualiza os dados de um usuário existente. O `global-setup` pega um id de usuário e deixa disponível em `USER_ID`.
- `tests/delete.spec.js`: apaga o usuário criado no POST e confirma que ele não existe mais.

## Ordem de execução
Eu configurei a suíte para rodar na ordem: **POST → GET → PUT → DELETE**.
Isso está descrito em `playwright.config.js` usando `projects` e `dependencies`.

## Arquivos importantes
- `playwright.config.js`: configuração geral (URL base, cabeçalhos, ordem dos projetos, reporter HTML).
- `global-setup.js`: preparo inicial; tenta acessar `/users` e define `process.env.USER_ID`.
- `tests/`: onde ficam as specs de API.
- `tests/data/context.json`: arquivo onde o POST guarda o id e dados do usuário criado.

## Dicas e problemas comuns
- Se a API ficar instável (ex.: erro 522), o `global-setup` tenta algumas vezes e segue sem quebrar a suíte. Alguns testes podem ser pulados se `USER_ID` não estiver disponível.
- Se aparecer `401 Unauthorized`, confira se o `ACCESS_TOKEN` no `.env` é válido.
- O relatório HTML fica gerado em `playwright-report/` após os testes.