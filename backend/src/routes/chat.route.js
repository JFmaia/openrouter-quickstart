import { OpenRouterService } from '../services/openrouter.service.js'

export async function chatRoute(fastify) {
  const openRouterService = new OpenRouterService()

  fastify.post('/chat', {
    schema: {
      body: {
        type: 'object',
        required: ['message', 'modelId'],
        properties: {
          message: { type: 'string', minLength: 1 },
          modelId: { type: 'string', minLength: 1 },
          sort: { type: 'string', enum: ['price', 'throughput', 'latency'] }
        }
      }
    }
  }, async (request, reply) => {
    const { message, modelId, sort } = request.body

    try {
      const result = await openRouterService.sendMessage(message, modelId, { sort })
      return reply.send({ response: result.content, model: result.model })
    } catch (error) {
      request.log.error(error)
      return reply.status(500).send({ error: 'Falha ao obter resposta do modelo' })
    }
  })
}
