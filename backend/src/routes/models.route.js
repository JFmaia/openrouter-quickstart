import { OpenRouterService } from '../services/openrouter.service.js'

export async function modelsRoute(fastify) {
  const openRouterService = new OpenRouterService()

  fastify.get('/models', async (request, reply) => {
    try {
      const models = await openRouterService.getModels()
      return reply.send({ models })
    } catch (error) {
      request.log.error(error)
      return reply.status(500).send({ error: 'Falha ao listar modelos' })
    }
  })

  fastify.get('/models/load', {
    schema: {
      querystring: {
        type: 'object',
        properties: {
          sort: { type: 'string', enum: ['price', 'throughput', 'latency'] }
        }
      }
    }
  }, async (request, reply) => {
    const { sort } = request.query

    try {
      const model = await openRouterService.loadModel({ sort })
      return reply.send({ model })
    } catch (error) {
      request.log.error(error)
      return reply.status(500).send({ error: 'Falha ao carregar modelo' })
    }
  })
}
