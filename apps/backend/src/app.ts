import Fastify, { type FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import { systemRoutes } from './routes/system.js';
import { authRoutes } from './routes/auth.js';
import { fsRoutes } from './routes/fs.js';
import { getRedis } from './services/redis.js';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: process.env['LOG_LEVEL'] ?? 'info',
      transport:
        process.env['NODE_ENV'] !== 'production'
          ? { target: 'pino-pretty', options: { colorize: true } }
          : undefined,
    },
  });

  // Rate limiting (Redis-backed in prod)
  await app.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
  });

  // CORS — whitelist frontend origin only
  await app.register(cors, {
    origin: process.env['CORS_ORIGIN'] ?? 'http://localhost:3000',
    credentials: true,
  });

  // Routes
  await app.register(systemRoutes, { prefix: '/api/system' });
  await app.register(authRoutes, { prefix: '/api/auth' });
  await app.register(fsRoutes, { prefix: '/api/fs' });

  // Graceful shutdown
  const shutdown = async () => {
    app.log.info('Shutting down...');
    const redis = getRedis();
    if (redis) await redis.quit();
    await app.close();
    process.exit(0);
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);

  return app;
}
