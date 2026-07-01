import axios from 'axios'

const API_BASE_URL = 'http://localhost:3000/api'

export class ChatService {
  constructor() {
    this.httpClient = axios.create({ baseURL: API_BASE_URL })
  }

  async loadModel(sort) {
    const response = await this.httpClient.get('/models/load', { params: { sort } })
    return response.data.model
  }

  async sendMessage(message, modelId, sort) {
    const response = await this.httpClient.post('/chat', { message, modelId, sort })
    return { response: response.data.response, model: response.data.model }
  }
}
