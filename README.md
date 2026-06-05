# RoterizAI

RoterizAI é um projeto full stack que usa IA para gerar materiais de venda para afiliados a partir de dados de usuário, marca e produto.

A aplicação possui:

- Backend em NestJS
- Frontend em Next.js com Tailwind CSS
- Banco PostgreSQL
- Integração com Gemini para geração de conteúdo
- Simulação de grupos de afiliados, produtos, ofertas e materiais por rede social

## Estrutura do projeto

```text
RoterizAI/
  back/   # API NestJS
  front/  # Interface Next.js
```

## Backend

O backend expõe a rota responsável por gerar materiais de venda com IA.

### Tecnologias

- NestJS
- TypeScript
- TypeORM
- PostgreSQL
- Gemini API

### Configuração

Entre na pasta do backend:

```bash
cd back
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` com base no `.env.example`:

```env
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash
GEMINI_MAX_OUTPUT_TOKENS=8192

POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USERNAME=postgres
POSTGRES_PASSWORD=
POSTGRES_DATABASE=RoterizAI
POSTGRES_SSL=false
```

Execute os scripts SQL em `back/database/postgres` para criar e popular o banco.

Inicie o backend:

```bash
npm run start:dev
```

Por padrão, a API roda em:

```text
http://localhost:3000
```

### Rota principal

```http
POST /sales-copilot/materials
```

Body:

```json
{
  "userId": "33333333-3333-4333-8333-333333333333",
  "companyId": "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
  "productIds": ["33333333-3333-4333-8333-333333333333"]
}
```

A resposta retorna materiais de venda organizados por rede social, incluindo estratégia, conteúdo e chamada para ação.

## Frontend

O frontend simula uma página oficial de grupos de afiliados. Nele é possível visualizar marcas, produtos, ofertas e solicitar a geração de materiais com IA.

### Tecnologias

- Next.js
- React
- Tailwind CSS
- Lucide React

### Como rodar

Entre na pasta do frontend:

```bash
cd front
```

Instale as dependências:

```bash
npm install
```

Inicie o frontend:

```bash
npm run dev
```

Por padrão, o front roda em:

```text
http://localhost:3001
```

O front possui uma rota proxy em:

```text
/api/materials
```

Ela encaminha as requisições para o backend em:

```text
http://localhost:3000/sales-copilot/materials
```

Caso queira alterar a URL do backend, defina a variável:

```env
BACKEND_URL=http://localhost:3000
```

## Fluxo da aplicação

1. O usuário acessa o frontend.
2. Escolhe uma marca afiliada.
3. Seleciona um produto.
4. Confere ou altera o `userId`.
5. Clica para gerar materiais com IA.
6. O frontend envia `userId`, `companyId` e `productIds` para o backend.
7. O backend busca os dados no banco, monta o contexto e envia para o Gemini.
8. A resposta é exibida no frontend em formato interativo por rede social.

## Scripts úteis

### Backend

```bash
npm run start:dev
npm run build
npm run lint
npm run test
```

### Frontend

```bash
npm run dev
npm run build
npm run lint
```

## Observações

- O arquivo `.env` não deve ser versionado.
- As pastas `node_modules`, `dist` e `.next` são ignoradas pelo Git.
- O PostgreSQL precisa estar rodando antes de iniciar o backend.
- O backend precisa estar rodando antes de solicitar geração de IA pelo frontend.
