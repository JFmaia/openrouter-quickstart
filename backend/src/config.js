import 'dotenv/config'

export const config = {
  apiKey: process.env.OPENROUTER_API_KEY,
  httpReferer: 'http://localhost:5173',
  xTitle: 'OpenRouter Quickstart',
  // EN: Manually curated pool. Validated against the live catalog (GET /models)
  // and sent as the `models` fallback array in /chat/completions.
  // PT: Pool curado manualmente. Validado contra o catálogo ao vivo (GET /models)
  // e enviado como array de fallback `models` no /chat/completions.
  models: [
    'openai/gpt-oss-20b:free',
    'cohere/north-mini-code:free',
    'poolside/laguna-xs.2:free'
  ],
  temperature: 0.2,
  maxTokens: 500,
  systemPrompt: 'You are a helpful assistant.',
  provider: {
    // EN: 'price' | 'throughput' | 'latency' — default used when the frontend sends no override
    // PT: 'price' | 'throughput' | 'latency' — padrão usado quando o front não manda override
    sort: 'price'
  }
}
