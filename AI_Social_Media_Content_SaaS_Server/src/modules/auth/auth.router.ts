import { Router } from "express";

const router: Router = Router();

// The auth module routes here are supplementary custom endpoints.
// Better-auth handles: /api/auth/sign-in, /api/auth/sign-up,
// /api/auth/sign-out, /api/auth/session, /api/auth/verify-email,
// /api/auth/forget-password, /api/auth/reset-password, /api/auth/callback/*

// Add any custom auth-adjacent endpoints here if needed
// e.g., router.post("/send-verification", ...)

export default router;
