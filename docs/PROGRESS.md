# VibeOS v2 — Progress

## M1 — Infrastruttura + Backend Core

### 2026-04-24 — Scaffold monorepo ✅
- [x] GitHub repo `filuppywear/vibeos2` creato
- [x] pnpm workspace + Turborepo configurati
- [x] TypeScript strict, ESLint, Prettier, Husky, commitlint
- [x] `apps/backend` — Fastify base struttura: routes (system, auth stub, fs stub), services (db, redis, syncthing)
- [x] `apps/web` — Next.js 14 App Router: layout mobile-first, login page stub
- [x] `packages/shared` — tipi API condivisi
- [x] `infra/nginx/api.vibeos.io.conf` — nginx config pronta
- [x] `infra/systemd/vibeos-backend.service` — systemd unit pronta
- [x] `.github/workflows/ci.yml` — CI lint+build+test

### TODO — Provisioning VM
- [ ] Installa Node 20 LTS, PostgreSQL 16, Redis 7, nginx su VM
- [ ] Crea utente `vibeos` (non-root)
- [ ] Crea dirs `/opt/vibeos/` e `/var/vibeos/`
- [ ] Crea `.env` da template con secrets reali
- [ ] `prisma migrate deploy`
- [ ] Systemd unit attivata
- [ ] `curl https://api.vibeos.io/api/system/health` risponde 200

### TODO — M2: Auth + Filesystem
- [ ] JWT login/refresh/logout implementati
- [ ] Path sandboxing con unit test (traversal, symlink, null bytes)
- [ ] REST /api/fs/* completo (list, read, write, mkdir, move, copy, delete, stat, upload, download)
- [ ] WebSocket /api/pty con session recovery
- [ ] chokidar watcher + .sync-conflict-* detection
