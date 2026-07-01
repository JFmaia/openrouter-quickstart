import Fastify from 'fastify'
import cors from '@fastify/cors'
import { config } from 'dotenv'
import { chatRoute } from './routes/chat.route.js'
import { modelsRoute } from './routes/models.route.js'

config()

const server = Fastify({ logger: true })

await server.register(cors, { origin: 'http://localhost:5173' })
await server.register(chatRoute, { prefix: '/api' })
await server.register(modelsRoute, { prefix: '/api' })

const port = Number(process.env.PORT) || 3000

await server.listen({ port, host: '0.0.0.0' })
