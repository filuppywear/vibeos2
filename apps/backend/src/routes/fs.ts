import type { FastifyInstance } from 'fastify';

// Filesystem routes — stub, full impl in M2
export async function fsRoutes(app: FastifyInstance) {
  app.get('/list', async (_req, reply) => {
    reply.status(501).send({ error: 'Not implemented — coming in M2' });
  });
}
