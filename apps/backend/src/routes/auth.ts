import type { FastifyInstance } from 'fastify';
import { z } from 'zod';

// Auth routes — stub, full impl in M2
export async function authRoutes(app: FastifyInstance) {
  app.post('/login', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 1 },
        },
      },
    },
    handler: async (_req, reply) => {
      // TODO M2: validate credentials, return JWT + refresh token
      reply.status(501).send({ error: 'Not implemented — coming in M2' });
    },
  });

  app.post('/refresh', async (_req, reply) => {
    reply.status(501).send({ error: 'Not implemented — coming in M2' });
  });

  app.post('/logout', async (_req, reply) => {
    reply.status(501).send({ error: 'Not implemented — coming in M2' });
  });
}
