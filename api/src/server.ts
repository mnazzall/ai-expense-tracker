import "dotenv/config";
import { buildApp } from "./app.js";

async function startServer() {
    const app = await buildApp();

    const PORT = Number(process.env.PORT ?? 3000);
    const HOST = process.env.HOST ?? "127.0.0.1";

    await app.listen({
        port: PORT,
        host: HOST,
    });
}

startServer().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});