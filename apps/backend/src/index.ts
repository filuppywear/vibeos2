import Fastify from 'fastify';
import { buildApp } from './app.js';

const start = async () => {
  const app = await buildApp();

  const host = process.env['HOST'] ?? '127.0.0.1';
  const port = parseInt(process.env['PORT'] ?? '8787', 10);

  try {
    await app.listen({ host, port });
    app.log.info(`VibeOS backend listening on ${host}:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
