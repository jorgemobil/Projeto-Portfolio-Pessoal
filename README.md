# Instrument Inventory API

API REST para cadastro e acompanhamento de instrumentos musicais em estoque.

## Funcionalidades
- Cadastro, edição e exclusão de Encarregado Regional
- Cadastro, edição e exclusão de Secretario da Música
- Cadastro, edição e exclusão de instrumentos musicais (Nome, Cor, Quantidade)
- Consulta pública de instrumentos
- Autenticação via JWT (login obrigatório para operações de cadastro, edição e exclusão)
- Documentação Swagger disponível

## Estrutura do Projeto
- `src/models/` — Banco de dados em memória
- `src/services/` — Lógica de negócio
- `src/controllers/` — Controladores das rotas
- `src/routes/` — Rotas da API
- `src/middleware/` — Middleware de autenticação JWT
- `resources/` — Arquivo Swagger (swagger.json)

## Usuários de exemplo
- Encarregado Regional: `encarregado@example.com` / `password` (role: encarregado_regional)
- Secretario da Música: `secretario@example.com` / `password` (role: secretario_musica)

## Instalação e execução
```bash
npm install
npm run dev
```
## Execução
```bash
npm start
```


A API estará disponível em `http://localhost:3000`

## Endpoints principais
- `POST /auth/login` — Login (retorna token JWT)
- `GET /usuarios` — Listar usuários
- `POST /usuarios` — Criar usuário (restrito)
- `PUT /usuarios/:id` — Editar usuário (restrito)
- `DELETE /usuarios/:id` — Excluir usuário (restrito)
- `GET /instruments` — Listar instrumentos
- `POST /instruments` — Criar instrumento (restrito)
- `PUT /instruments/:id` — Editar instrumento (restrito)
- `DELETE /instruments/:id` — Excluir instrumento (restrito)

## Autenticação
Para acessar rotas protegidas, inclua o token JWT no header:
```
Authorization: Bearer <token>
```

## Documentação Swagger
Acesse `http://localhost:3000/docs` para visualizar e testar os endpoints.

## Observações
- O banco de dados é em memória, os dados são reiniciados ao parar o servidor.
- Para produção, altere a chave JWT e implemente hash de senha.
