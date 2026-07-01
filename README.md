# OpenRouter Quickstart

Chat de exemplo usando a [OpenRouter API](https://openrouter.ai) para acessar múltiplos modelos de IA por uma única API. Backend em Fastify e frontend em Vue 3 + Vite.

## Estrutura

- `backend/` — API Fastify que fala com a OpenRouter (`/api/chat`, `/api/models`, `/api/models/load`)
- `frontend/` — interface de chat em Vue 3 + Vite

## Como rodar

1. Instale as dependências de ambos os projetos:

   ```bash
   npm run install:all
   ```

2. Configure a chave da OpenRouter:

   ```bash
   cp backend/.env.example backend/.env
   # edite backend/.env e coloque sua OPENROUTER_API_KEY
   ```

3. Suba backend e frontend juntos:

   ```bash
   npm run dev
   ```

   Backend em `http://localhost:3000`, frontend em `http://localhost:5173`.

## Configuração

Os modelos usados e o critério de ordenação padrão (`price` | `throughput` | `latency`) ficam em `backend/src/config.js`.
