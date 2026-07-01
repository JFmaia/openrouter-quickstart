import axios from 'axios'
import { config } from '../config.js'

const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1'

export class OpenRouterService {
  constructor() {
    // EN: Default top_k sent on every request. undefined = omit the param.
    // PT: top_k padrão enviado em toda requisição. undefined = omite o parâmetro.
    this.topK = undefined
    this.httpClient = axios.create({
      baseURL: OPENROUTER_BASE_URL,
      headers: {
        'Authorization': `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': config.httpReferer,
        'X-Title': config.xTitle
      }
    })
  }

  async getModels() {
    const response = await this.httpClient.get('/models')
    return response.data.data
  }

  async getModelEndpoints(modelId) {
    const response = await this.httpClient.get(`/models/${modelId}/endpoints`)
    return response.data.data.endpoints
  }

  // EN: Loads (resolves) which model OpenRouter actually picks for a given sort criterion.
  // The `models` fallback array is tried in order — OpenRouter does NOT reorder it by
  // provider.sort, so the pool is pre-ranked by real endpoint stats before the call.

  // PT: Carrega (resolve) qual modelo o OpenRouter realmente escolhe para um critério de ordenação.
  // O array de fallback `models` é tentado em ordem — o OpenRouter NÃO o reordena por
  // provider.sort, então o pool é pré-ranqueado com estatísticas reais dos endpoints antes da chamada.
  async loadModel({ sort } = {}) {
    const resolvedSort = sort ?? config.provider.sort
    const response = await this.httpClient.post('/chat/completions', {
      models: config.models,
      provider: { sort: resolvedSort },
      messages: [{ role: 'user', content: 'ping' }],
      max_tokens: 1
    })

    return response.data.model
  }

  // EN: topK and sort override the instance/config defaults for this call only
  // PT: topK e sort sobrescrevem os padrões da instância/config apenas para esta chamada
  async sendMessage(userMessage, modelId, { sort, topK } = {}) {
    const body = {
      model: modelId,
      provider: { sort: sort ?? config.provider.sort },
      messages: [
        { role: 'system', content: config.systemPrompt },
        { role: 'user', content: userMessage }
      ],
      temperature: config.temperature,
      max_tokens: config.maxTokens
    }

    const resolvedTopK = topK ?? this.topK
    if (resolvedTopK !== undefined) {
      body.top_k = resolvedTopK
    }

    const response = await this.httpClient.post('/chat/completions', body)
    return {
      content: response.data.choices[0].message.content,
      model: response.data.model
    }
  }
}
