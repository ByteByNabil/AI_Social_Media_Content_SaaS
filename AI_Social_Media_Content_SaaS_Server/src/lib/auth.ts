declare const require: any;

import "dotenv/config";
import { prisma } from "./prisma";
import nodemailer from "nodemailer";

// ─── Email transporter ────────────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.APP_USER,
        pass: process.env.APP_PASS,
    },
});

// ─── Helpers ──────────────────────────────────────────────────────────────────
const APP_URL = process.env.APP_URL ?? "http://localhost:3000";
const isProd = process.env.NODE_ENV === "production";

async function safeEmail(fn: () => Promise<void>, label: string) {
    try {
        await fn();
    } catch (err) {
        console.error(`⚠️ Email failed [${label}] (check APP_USER/APP_PASS):`, err);
    }
}

// ─── Better-auth initialization ───────────────────────────────────────────────
// Workaround for TypeScript compiling dynamic import() to require() in CommonJS environments.
// Since better-auth is pure ESM, require() fails at runtime on Vercel.
// We use a dummy require inside an unreachable block to force Vercel's bundler to include the packages.
try {
    if (false) {
        require("better-auth");
        require("better-auth/adapters/prisma");
    }
} catch (e) {}

const dynamicImport = new Function("specifier", "return import(specifier)");

let _auth: Awaited<ReturnType<typeof createAuth>> | null = null;

async function createAuth() {
    const { betterAuth } = await dynamicImport("better-auth");
    const { prismaAdapter } = await dynamicImport("better-auth/adapters/prisma");

    return betterAuth({
        database: prismaAdapter(prisma, { provider: "postgresql" }),

        // ─── Trusted origins ─────────────────────────────────────────────────
        trustedOrigins: [
            // Production URLs (from env vars)
            APP_URL,
            process.env.CLIENT_URL ?? APP_URL,
            process.env.BETTER_AUTH_URL ?? "",
            // Hardcoded Vercel production URLs — ensures CORS works even when
            // CLIENT_URL env var is missing from Vercel project settings
            "https://ai-social-media-content-saas-client.vercel.app",
            "https://ai-social-media-content-saa-s-serve.vercel.app",
            // Local dev fallbacks
            "http://localhost:3000",
            "http://localhost:5000",
            "http://localhost:5173",
            "http://127.0.0.1:3000",
        ].filter(Boolean),

        // ─── Cookie settings ─────────────────────────────────────────────────
        advanced: {
            defaultCookieAttributes: {
                sameSite: isProd ? "none" : "lax",
                secure: isProd,
                httpOnly: true,
            },
        },

        // ─── Additional user fields ──────────────────────────────────────────
        user: {
            deleteUser: {
                enabled: true,
                // Optionally add a hook to prevent accidental admin deletion
                beforeDelete: async (user: any) => {
                    if (user.role === "ADMIN") {
                        throw new Error("Cannot delete an ADMIN account via this endpoint");
                    }
                },
            },
            additionalFields: {
                role: {
                    type: "string",
                    defaultValue: "USER",
                    required: false,
                    returned: true,   // ← expose in session.user so frontend can read it
                },
                phone: {
                    type: "string",
                    required: false,
                },
                status: {
                    type: "string",
                    defaultValue: "ACTIVE",
                    required: false,
                    returned: true,   // ← expose in session.user
                },
            },
        },

        // ─── Email + Password ────────────────────────────────────────────────
        emailAndPassword: {
            enabled: true,
            autoSignIn: true,
            requireEmailVerification: isProd,

            // Password reset
            sendResetPassword: async ({ user, url, token }: any) => {
                const resetUrl = `${APP_URL}/reset-password?token=${token}`;

                // ✅ Always log in dev so you can test without SMTP
                if (!isProd) {
                    console.log("\n🔑 [DEV] Password Reset Token:");
                    console.log(`   Token: ${token}`);
                    console.log(`   URL:   ${resetUrl}`);
                    console.log(`   Use this token in POST /api/auth/reset-password\n`);
                }

                await safeEmail(async () => {
                    await transporter.sendMail({
                        from: `"AI Social Media Content SaaS" <${process.env.APP_USER ?? "noreply@aicontent.com"}>`,
                        to: user.email,
                        subject: "Reset your password",
                        html: `
                            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
                                <div style="background:#0f172a;color:#fff;padding:20px;text-align:center;border-radius:8px 8px 0 0;">
                                    <h1 style="margin:0;font-size:22px;">AI Social Media Content SaaS</h1>
                                </div>
                                <div style="padding:30px;background:#fff;border:1px solid #e2e8f0;">
                                    <h2 style="color:#0f172a;">Reset Your Password</h2>
                                    <p>Hello ${user.name},</p>
                                    <p>We received a request to reset your password. Click the button below:</p>
                                    <div style="text-align:center;margin:30px 0;">
                                        <a href="${resetUrl}" style="background:#2563eb;color:#fff;padding:14px 28px;text-decoration:none;border-radius:6px;font-weight:bold;display:inline-block;">
                                            Reset Password
                                        </a>
                                    </div>
                                    <p style="color:#64748b;font-size:13px;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
                                </div>
                            </div>
                        `,
                    });
                    console.log(`✅ Password reset email sent to ${user.email}`);
                }, "reset-password");
            },
        },

        // ─── Social providers ────────────────────────────────────────────────
        socialProviders: {
            google: {
                clientId: process.env.GOOGLE_CLIENT_ID || "",
                clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
            },
        },

        // ─── Email verification ──────────────────────────────────────────────
        emailVerification: {
            sendOnSignUp: true,
            autoSignInAfterVerification: true,
            sendVerificationEmail: async ({ user, token }: any) => {
                const verificationUrl = `${APP_URL}/verify-email?token=${token}`;
                await safeEmail(async () => {
                    await transporter.sendMail({
                        from: `"AI Social Media Content SaaS" <${process.env.APP_USER ?? process.env.EMAIL_FROM ?? "noreply@aicontent.com"}>`,
                        to: user.email,
                        subject: "Please verify your email!",
                        html: `
                            <!DOCTYPE html>
                            <html lang="en">
                            <head>
                                <meta charset="UTF-8" />
                                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                                <title>Email Verification</title>
                            </head>
                            <body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,Helvetica,sans-serif;">
                                <div style="max-width:600px;margin:40px auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,0.05);">
                                    <div style="background:#0f172a;color:#fff;padding:20px;text-align:center;">
                                        <h1 style="margin:0;font-size:22px;">AI Social Media Content SaaS</h1>
                                    </div>
                                    <div style="padding:30px;color:#334155;line-height:1.6;">
                                        <h2 style="margin-top:0;color:#0f172a;">Verify Your Email Address</h2>
                                        <p>Hello ${user.name},<br/><br/>
                                        Thank you for registering. Please confirm your email address to activate your account.</p>
                                        <div style="text-align:center;margin:30px 0;">
                                            <a href="${verificationUrl}" style="background:#2563eb;color:#fff;padding:14px 28px;text-decoration:none;font-weight:bold;border-radius:6px;display:inline-block;">
                                                Verify Email
                                            </a>
                                        </div>
                                        <p>If the button doesn't work, copy this link: <a href="${verificationUrl}" style="color:#2563eb;">${verificationUrl}</a></p>
                                        <p>Regards,<br/><strong>AI Social Media Content SaaS Team</strong></p>
                                    </div>
                                    <div style="background:#f1f5f9;padding:20px;text-align:center;font-size:13px;color:#64748b;">
                                        © 2025 AI Social Media Content SaaS. All rights reserved.
                                    </div>
                                </div>
                            </body>
                            </html>
                        `,
                    });
                    console.log(`✅ Verification email sent to ${user.email}`);
                }, "verify-email");
            },
        },
    });
}

// ─── Public API ───────────────────────────────────────────────────────────────
// Returns the singleton auth instance — initialized once per process
export const getAuth = async () => {
    if (!_auth) {
        _auth = await createAuth();
    }
    return _auth;
};

// GOOGLE_CLIENT_ID
// GOOGLE_CLIENT_SECRET
