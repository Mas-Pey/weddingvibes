import type { FastifyInstance } from 'fastify'
import fp from 'fastify-plugin'
import type { SignInRequest, SignUpRequest, UserResponse } from '../types/auth.js'

/**
 * 
 * ROUTES
 */
async function authenticationRoute(fastify: FastifyInstance) {
    fastify.post<{ Body: SignInRequest }>('/sign-in', (req) => {
        const { email } = req.body
        const token = fastify.jwt.sign({ email })
        return {  email , token }
    })

    fastify.post<{ Body: SignUpRequest }>('/sign-up', (req) => {
        const { name, email, password } = req.body
        // response safe for client
        const safeUser: UserResponse = { name, email }
        return safeUser
    })

    fastify.get('/me', { preHandler: [fastify.authenticate] }, (req) => {
        return req.user
    })
} 

export default fp(authenticationRoute)