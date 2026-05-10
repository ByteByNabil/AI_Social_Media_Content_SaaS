# AI Social Media Content SaaS — Backend Server

Production-ready REST API for an AI-powered social media content platform built with Node.js, Express, TypeScript, Prisma 7, and Better-auth.

---

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Fill in your values (see Environment Variables section)

# Run database migrations
pnpm prisma migrate dev

# Generate Prisma client
pnpm prisma generate

# Seed admin user
npx ts-node src/scripts/seedAdmin.ts

# Start development server
pnpm dev
```

---

## 📁 Project Structure

```
src/
├── app.ts                    # Express app — routes, middleware, CORS
├── server.ts                 # HTTP server entry — DB, sockets, workers
├── config/
│   ├── gemini.ts             # Google Gemini AI client
│   ├── openai.ts             # OpenAI client
│   └── stripe.ts             # Stripe client
├── lib/
│   ├── auth.ts               # Better-auth configuration
│   ├── logger.ts             # Pino logger
│   ├── prisma.ts             # Prisma client singleton
│   └── redis.ts              # Optional Redis client
├── cache/
│   └── ai.cache.ts           # Redis caching layer (AI + dashboard)
├── constants/
│   ├── ai.constants.ts       # Models, platforms, tones, content types
│   └── plans.ts              # Plan limits (FREE / PRO / BUSINESS)
├── middlewares/
│   ├── auth.middlewares.ts   # Better-auth session + role guard
│   ├── errorHandler.middleware.ts
│   ├── rateLimiter.middleware.ts
│   ├── usageLimit.middleware.ts  # Monthly quota + feature gating
│   └── validate.middleware.ts    # Zod request validation
├── modules/
│   ├── admin/                # Platform admin (users, stats, subscriptions)
│   ├── ai/                   # AI generation engine + streaming chat
│   │   ├── chat/             # SSE streaming chat with history
│   │   ├── prompts/          # Prompt builders (caption, blog, hashtag…)
│   │   └── providers/        # Gemini + OpenAI providers
│   ├── analytics/            # Dashboard + usage stats
│   ├── auth/                 # Auth router (Better-auth handles all flows)
│   ├── billing/              # Stripe checkout, portal, webhook
│   ├── content/              # Generated content history
│   ├── notifications/        # User notifications
│   ├── referral/             # Referral links + earnings
│   ├── teams/                # Team management + member invites
│   ├── templates/            # Content templates (public + private)
│   ├── users/                # Profile management + usage stats
│   └── workflows/            # AI workflow automation
├── queues/
│   ├── ai.queue.ts           # BullMQ AI job queue
│   └── email.queue.ts        # BullMQ email queue
├── jobs/
│   ├── ai.worker.ts          # Background AI processing worker
│   └── email.worker.ts       # Transactional email worker
├── socket/
│   └── socket.ts             # Socket.io (real-time notifications)
├── scripts/
│   └── seedAdmin.ts          # Admin user seeder
├── types/
│   └── express.d.ts          # Express Request type extensions
└── utils/
    ├── hash.ts               # Cache key hashing
    ├── jwt.ts                # JWT sign/verify
    └── response.ts           # Standardized API response helpers
```

---

## 🔌 API Routes

### Auth (`/api/auth/*`)
Fully handled by Better-auth. Key endpoints:
- `POST /api/auth/sign-up/email`
- `POST /api/auth/sign-in/email`
- `POST /api/auth/sign-out`
- `GET  /api/auth/session`
- `POST /api/auth/verify-email`
- `POST /api/auth/forget-password`
- `POST /api/auth/reset-password`

### AI Generation (`/api/ai/*`) — Auth required
| Method | Route | Plan |
|--------|-------|------|
| `POST` | `/api/ai/generate/caption` | All |
| `POST` | `/api/ai/generate/blog` | All |
| `POST` | `/api/ai/generate/hashtags` | All |
| `POST` | `/api/ai/generate/rewrite` | All |
| `POST` | `/api/ai/generate/tone` | All |
| `POST` | `/api/ai/generate/calendar` | PRO+ |
| `POST` | `/api/ai/workflow/run` | PRO+ |
| `GET`  | `/api/ai/history` | All |
| `POST` | `/api/ai/chat` | Create chat |
| `GET`  | `/api/ai/chat/:id` | Get chat |
| `POST` | `/api/ai/chat/:id/message` | **SSE streaming** |
| `DELETE` | `/api/ai/chat/:id` | Delete chat |

### Billing (`/api/billing/*`) — Auth required
| Method | Route | Description |
|--------|-------|-------------|
| `GET`  | `/subscription` | Get current plan |
| `POST` | `/create-checkout` | Start Stripe checkout |
| `POST` | `/create-portal` | Open billing portal |
| `POST` | `/api/payments/webhook` | Stripe webhook (no auth) |

### Other Modules
```
GET/PUT/DELETE  /api/users/me
GET             /api/users/me/usage
GET/POST/PUT/DELETE /api/templates
GET             /api/content/history
GET/DELETE      /api/content/:id
GET             /api/analytics/dashboard
GET             /api/analytics/usage          # PRO+
GET/POST/DELETE /api/workflows                # PRO+
POST            /api/workflows/:id/run        # PRO+
GET/POST        /api/teams                    # PRO+
POST            /api/teams/:id/invite
DELETE          /api/teams/:id/members/:memberId
GET/PUT/DELETE  /api/notifications
GET             /api/referrals/link
GET             /api/referrals/stats
GET             /api/admin/stats              # ADMIN only
GET             /api/admin/users
GET             /api/admin/subscriptions
```

---

## 🌍 Environment Variables

```env
# Database (required)
DATABASE_URL=postgresql://user:password@localhost:5432/dbname

# Auth — Better-auth (required)
BETTER_AUTH_SECRET=your-32-char-secret
BETTER_AUTH_URL=http://localhost:5000

# AI (at least one required)
GEMINI_API_KEY=               # Default model — used for all plans
OPENAI_API_KEY=               # Optional — enables GPT-4o for PRO/BUSINESS

# Stripe (required for billing)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_BUSINESS_PRICE_ID=price_...

# App
APP_URL=http://localhost:3000  # Frontend URL (for CORS + Stripe redirects)
NODE_ENV=development
PORT=5000

# Redis — Optional (enables caching + background queues)
REDIS_URL=redis://localhost:6379

# Email — Optional (needed for email worker)
APP_USER=your@gmail.com
APP_PASS=your-app-password

# Admin seed
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=ChangeMe123!
```

---

## 💳 Plan Limits

| Feature | FREE | PRO | BUSINESS |
|---------|------|-----|----------|
| Generations/month | 10 | Unlimited | Unlimited |
| Templates | 5 max | Unlimited | Unlimited |
| Team members | 1 | 5 | 25 |
| Analytics | ❌ | ✅ | ✅ |
| Workflows | ❌ | ✅ | ✅ |
| Teams | ❌ | ✅ | ✅ |
| GPT-4o access | ❌ | ✅ | ✅ |

---

## 🛠️ Scripts

```bash
pnpm dev                    # Start dev server with hot reload
pnpm build                  # Compile TypeScript to dist/
pnpm prisma migrate dev     # Run DB migrations
pnpm prisma generate        # Regenerate Prisma client
pnpm prisma studio          # Open Prisma Studio
pnpm stripe:webhook         # Forward Stripe events to localhost
```

---

## 🔧 Architecture Notes

- **Better-auth** is the single source of truth for authentication — no custom JWT for sessions
- **Redis is optional** — server starts and runs fully without it; caching + queues simply disable
- **AI routing** — Gemini is default (fast + cheap). OpenAI is only used if `OPENAI_API_KEY` is set AND user is PRO/BUSINESS
- **Stripe webhook** must be registered **before** `express.json()` — raw body required for signature verification
- **Prisma 7** — datasource URL is in `prisma.config.ts`, not `schema.prisma`
