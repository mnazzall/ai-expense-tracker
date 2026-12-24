import type { FastifyInstance } from "fastify";
import { sql } from "drizzle-orm";
import { db } from "../db/index.js";

export default async function healthRoutes(
  app: FastifyInstance
) {
  app.get("/health", async () => {
    return {
      status: "ok",
      application: "AI Expense Tracker API",
      version: "0.1.0",
      timestamp: new Date().toISOString(),
    };
  });

  app.get("/ready", async (request, reply) => {
    try {
      await db.execute(sql`SELECT 1`);

      return {
        status: "ready",
        database: "connected",
      };
    } catch (error) {
      request.log.error({ err: error }, "Database connection failed");

      return reply.code(503).send({
        status: "not ready",
        database: "disconnected",
      });
    }
  });
}

