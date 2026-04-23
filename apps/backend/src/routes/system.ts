import type { FastifyInstance } from 'fastify';
import { getPrisma } from '../services/db.js';
import { getRedis } from '../services/redis.js';
import { getSyncStatus } from '../services/syncthing.js';

export async function systemRoutes(app: FastifyInstance) {
  // Health check — used by nginx, monitoring, CI
  app.get('/health', async (_req, reply) => {
    const dbOk = await checkDb();
    const redisOk = await checkRedis();

    const status = dbOk && redisOk ? 'ok' : 'degraded';
    reply.status(status === 'ok' ? 200 : 503).send({
      status,
      version: '0.1.0',
      uptime: Math.floor(process.uptime()),
      db: dbOk ? 'ok' : 'error',
      redis: redisOk ? 'ok' : 'error',
    });
  });

  // Sync status — proxies Syncthing API
  app.get('/sync-status', async (_req, reply) => {
    const sync = await getSyncStatus();
    reply.send(sync);
  });

  // Prometheus-compatible metrics (minimal)
  app.get('/metrics', async (_req, reply) => {
    const mem = process.memoryUsage();
    reply
      .header('Content-Type', 'text/plain; version=0.0.4')
      .send(
        [
          `# HELP process_uptime_seconds Server uptime`,
          `# TYPE process_uptime_seconds gauge`,
          `process_uptime_seconds ${process.uptime().toFixed(2)}`,
          `# HELP process_heap_used_bytes Heap memory used`,
          `# TYPE process_heap_used_bytes gauge`,
          `process_heap_used_bytes ${mem.heapUsed}`,
        ].join('\n'),
      );
  });
}

async function checkDb(): Promise<boolean> {
  try {
    const prisma = getPrisma();
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

async function checkRedis(): Promise<boolean> {
  try {
    const redis = getRedis();
    if (!redis) return false;
    await redis.ping();
    return true;
  } catch {
    return false;
  }
}
