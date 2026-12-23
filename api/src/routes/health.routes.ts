import { FastifyInstance } from "fastify";

export default async function healthRoutes(app: FastifyInstance) 
{
    app.get("/health", async () => {
        return {
            status: "ok",
            application: "AI Expense Tracker",
            version: "0.1.0",
            timestamp: new Date().toISOString(),
        };
    });
}

