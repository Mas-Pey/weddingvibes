import fastify, { type FastifyReply, type FastifyRequest } from 'fastify'
import jwtFastify from '@fastify/jwt'
import authenticationRoute from './features/authentication.ts'

/**
 * MODULE AUGMENTATION
 * 
 */
declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>
  }

  interface FastifyRequest {
    jwtVerify(): Promise<void>
  }
}

const server = fastify()

/**
 * 
 * PLUGINS
 * 
 */
server.register(jwtFastify, {
  secret: 'supersecret'
})

server.decorate('authenticate', async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    await request.jwtVerify()
  } catch (error) {
    reply.send(error)
  }
})

/**
 * 
 * 
 * ROUTES
 */
server.register(authenticationRoute)

server.listen({ port: 8080 }, (err, address) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }
  console.log(`Server listening at ${address}`)
})