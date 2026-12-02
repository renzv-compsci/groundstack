import type { Health } from "@starter/shared";
import Fastify from "fastify";
import { openDb } from "./db";

export function buildServer() {
  const app = Fastify({ logger: true });
  app.get("/health", async (): Promise<Health> => ({ status: "ok" }));
  app.get("/notes", async () => {
    const db = openDb();
    return db.prepare("SELECT id, body FROM notes ORDER BY id").all();
  });
  return app;
}

const start = async () => {
  const app = buildServer();
  await app.listen({ port: 3001, host: "0.0.0.0" });
};

if (require.main === module) {
  void start();
}
