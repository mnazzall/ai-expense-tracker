import Fastify from "fastify";
import cors from "@fastify/cors";
import { closeDatabase } from "./db/index.js";
import healthRoutes from "./routes/health.routes.js";

export async function buildApp() {
    const app = Fastify({
        logger: true,
    });

    await app.register(cors, {
        origin: process.env.WEB_ORIGIN 
        ?? "http://localhost:5173",
    });
    
    await app.register(healthRoutes);

    app.addHook("onClose", async () => {
    await closeDatabase();
    });

    return app;
}