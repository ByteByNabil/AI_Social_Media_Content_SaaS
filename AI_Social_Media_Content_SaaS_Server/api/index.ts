/**
 * Vercel Serverless Entry Point
 *
 * Vercel discovers this file automatically (api/ directory convention).
 * It exports the Express app as the default handler — no http.listen() needed.
 * Local dev still uses src/server.ts (http.createServer → listen).
 */
import app from "../src/app";

export default app;
