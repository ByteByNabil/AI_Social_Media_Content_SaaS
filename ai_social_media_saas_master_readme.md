# 🚀 NextGeN AI — AI Social Media Content SaaS

> **A full-stack, production-ready AI-powered platform** for content creators, marketers, startups, and agencies to generate social media content, automate workflows, and scale their marketing 10x faster.

---

## 📌 Table of Contents

1. [Product Vision](#product-vision)
2. [Tech Stack](#tech-stack)
3. [System Architecture](#system-architecture)
4. [Backend Architecture](#backend-architecture)
5. [Frontend Architecture](#frontend-architecture)
6. [API Reference](#api-reference)
7. [Pricing Plans](#pricing-plans)
8. [Environment Variables](#environment-variables)
9. [Getting Started](#getting-started)
10. [Deployment](#deployment)

---

## 🎯 Product Vision

Build a modern AI-powered platform where creators, marketers, startups, agencies, and businesses can:

- Generate viral AI social media content across all platforms
- Automate marketing workflows from topic to publish
- Create SEO-optimized blog posts and long-form content
- Chat with a persistent AI assistant for creative guidance
- Track usage analytics and engagement metrics
- Collaborate with team members in shared workspaces
- Manage and reuse custom prompt templates
- Subscribe to premium plans via Stripe

---

## 👥 Target Users

| Segment | Description |
|---|---|
| Content Creators | Influencers, YouTubers, Bloggers |
| Marketing Agencies | Teams managing multiple brands |
| Startups | Fast-growing SaaS companies |
| Freelancers | Social media managers, copywriters |
| E-commerce Brands | D2C brands scaling their content |

---

## 🧠 Core Product Modules

| Module | Status | Description |
|---|---|---|
| Authentication | ✅ Live | JWT + Better Auth + Google OAuth |
| AI Generator | ✅ Live | Multi-model AI content generation |
| AI Chat Assistant | ✅ Live | Persistent context-aware AI chat |
| Templates | ✅ Live | Reusable custom prompt templates |
| Workflows | ✅ Live | AI automation workflow builder |
| Analytics | ✅ Live | Content & SaaS analytics dashboard |
| Billing | ✅ Live | Stripe subscription management |
| Teams | ✅ Live | Invite & collaborate with members |
| Notifications | ✅ Live | Real-time dropdown notifications |
| Referral System | ✅ Live | Viral growth referral engine |
| Content History | ✅ Live | Full AI generation history |
| Admin Dashboard | ✅ Live | Platform management panel |
| Explore Templates | ✅ Live | Public AI template library |

---

## 🏗 System Architecture

```
Browser (Next.js 16 + React 19)
         ↓
API Gateway (Express 5 + TypeScript)
         ↓
Core Modules
 ├── Auth Module (Better Auth + JWT)
 ├── AI Module (OpenAI + Gemini)
 ├── Billing Module (Stripe)
 ├── Analytics Module
 ├── Workflows Module
 ├── Teams Module
 ├── Referral Module
 ├── Notifications Module
 └── Admin Module
         ↓
Infrastructure
 ├── PostgreSQL (Prisma ORM)
 ├── Redis (ioredis + BullMQ)
 ├── Stripe (Payments)
 ├── Socket.io (Realtime)
 └── Nodemailer (Email)
```

---

# ==========================================
# 🔥 BACKEND ARCHITECTURE
# ==========================================

## 🧠 Backend Tech Stack

| Category | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js v5 |
| Language | TypeScript v6 |
| ORM | Prisma v7 |
| Database | PostgreSQL |
| Authentication | Better Auth v1.6 + JWT |
| AI Providers | OpenAI v6 + Google Gemini v0.24 |
| Queues | BullMQ v5 |
| Cache | Redis (ioredis v5) |
| Realtime | Socket.io v4 |
| Billing | Stripe v22 |
| Logging | Pino + Pino-Pretty |
| Monitoring | Sentry v10 |
| Validation | Zod v4 + Express Validator v7 |
| Email | Nodemailer v8 |

---

## 📂 Backend Folder Structure

```
AI_Social_Media_Content_SaaS_Server/
├── src/
│   ├── app.ts                  # Express app setup
│   ├── server.ts               # Server entry point
│   │
│   ├── config/                 # Environment config
│   ├── modules/                # Feature modules
│   │   ├── admin/              # Admin panel logic
│   │   ├── ai/                 # AI engine
│   │   │   ├── ai.controller.ts
│   │   │   ├── ai.service.ts
│   │   │   ├── ai.router.ts
│   │   │   ├── ai.validation.ts
│   │   │   ├── prompt.service.ts
│   │   │   ├── chat/           # AI Chat module
│   │   │   ├── prompts/        # Prompt templates
│   │   │   └── providers/      # OpenAI + Gemini
│   │   ├── analytics/          # Analytics engine
│   │   ├── auth/               # Authentication
│   │   ├── billing/            # Stripe billing
│   │   ├── content/            # Content management
│   │   ├── notifications/      # Notification system
│   │   ├── referral/           # Referral system
│   │   ├── teams/              # Team collaboration
│   │   ├── templates/          # Prompt templates
│   │   ├── users/              # User management
│   │   └── workflows/          # Workflow automation
│   │
│   ├── middlewares/            # Express middlewares
│   ├── cache/                  # Redis cache layer
│   ├── queues/                 # BullMQ queue setup
│   ├── jobs/                   # Background job workers
│   ├── socket/                 # Socket.io server
│   ├── services/               # Shared services
│   ├── lib/                    # Shared libraries
│   ├── utils/                  # Utility functions
│   ├── types/                  # TypeScript types
│   ├── constants/              # App constants
│   ├── scripts/                # Seed scripts (seedAdmin.ts)
│   └── logs/                   # Log files
│
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── migrations/             # DB migrations
│
├── package.json
├── tsconfig.json
└── Dockerfile
```

---

## 🔐 Authentication System

Built with **Better Auth v1.6** for session management + custom JWT layer.

**Features:**
- Email + Password Registration / Login
- Google OAuth 2.0
- JWT Access Tokens + Refresh Token Cookies
- Persistent Sessions via Better Auth
- Forgot Password Flow
- Email Verification
- Role-Based Access Control (RBAC)
- Route Protection Middleware

**Roles:**
```
USER    → Standard authenticated user
MANAGER → Team manager with elevated permissions
ADMIN   → Full platform administration access
```

**Auth Flow:**
```
Register/Login
     ↓
Better Auth Session
     ↓
JWT Access Token (header)
     ↓
Refresh Token (HttpOnly Cookie)
     ↓
Persistent Session
```

---

## 🤖 AI System

Multi-model AI engine with intelligent routing between providers.

**Providers:**
- `OpenAI` — GPT-4o for high-quality outputs
- `Google Gemini` — gemini-2.0-flash for speed & volume

**AI Content Types:**

| Type | Description |
|---|---|
| `CAPTION` | Instagram, LinkedIn, TikTok, Twitter captions |
| `BLOG` | Long-form SEO blog articles |
| `HASHTAG` | Trending and niche hashtag sets |
| `REWRITE` | Content rewriting and paraphrasing |
| `TONE_CHANGE` | Change tone (professional, funny, emotional) |
| `CALENDAR` | AI content calendar and schedule |
| `WORKFLOW` | Multi-step AI automation outputs |
| `CHAT` | Persistent AI chat assistant |
| `AD_COPY` | Paid ad copy for social platforms |
| `EMAIL` | Email marketing and newsletter content |
| `THREAD` | Twitter/X multi-post thread generation |
| `SCRIPT` | YouTube/TikTok video script writing |

**AI Flow:**
```
User Prompt + Context
       ↓
Prompt Engine (System Prompt Builder)
       ↓
AI Router
 ├── OpenAI GPT-4o
 └── Google Gemini 2.0 Flash
       ↓
Structured JSON Parser
       ↓
Save to PostgreSQL (ContentGeneration)
       ↓
Return to Frontend
```

---

## 💳 Billing System (Stripe)

**Plans:**

| Plan | Price | Features |
|---|---|---|
| Free | $0/forever | 20 AI generations/day, Basic templates, AI Chat, 7-day history |
| Pro | $19/month | Unlimited AI, All types, Workflows, Analytics, Priority support |
| Business | $49/month | Everything in Pro + GPT-4o, Team collaboration, API access, Custom brand voice |

**Stripe Integration:**
- Checkout Sessions
- Billing Portal (manage/cancel)
- Webhook Event Handling
- Subscription Sync to DB
- Session Verification on Return

**Webhook Events Handled:**
```
checkout.session.completed
invoice.paid
customer.subscription.updated
customer.subscription.deleted
```

---

## 📊 Analytics Engine

Tracks and aggregates:
- Total AI generations per user
- Generations by content type
- Token usage
- Daily/monthly active usage
- Subscription revenue metrics
- Template usage statistics

---

## 📣 Real-time System (Socket.io)

**Notification Types:**
- AI generation completed
- Billing / subscription updated
- Workflow execution success
- Team invite received
- Admin alerts

---

## 🛡 Security

| Layer | Implementation |
|---|---|
| HTTP Headers | Helmet v8 |
| Rate Limiting | express-rate-limit v8 |
| CORS | Configured origin whitelist |
| Input Validation | Zod v4 + Express Validator v7 |
| Password Hashing | bcryptjs v3 |
| Cookies | HttpOnly + Secure + SameSite |
| Logging | Pino structured logging |
| Error Tracking | Sentry v10 |

---

## 🔄 Queue System (BullMQ)

Background job processing for:
- Heavy AI generation tasks
- Email delivery
- Analytics aggregation
- Notification dispatch
- Report generation

```
API Request
     ↓
Job added to BullMQ Queue
     ↓
Worker picks up job
     ↓
Process + Save Result
     ↓
Notify via Socket.io
```

---

## 📋 Scripts

```bash
pnpm dev              # Start dev server with tsx watch
pnpm build            # Generate Prisma client + compile TS
pnpm start            # Run compiled production server
pnpm seed:admin       # Seed initial admin user
pnpm stripe:webhook   # Forward Stripe webhooks to localhost:5000
```

---

# ==========================================
# 🎨 FRONTEND ARCHITECTURE
# ==========================================

## 🖥 Frontend Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript v5 |
| React Version | React 19 |
| Styling | Tailwind CSS v4 |
| Component Library | shadcn/ui + Radix UI |
| Animations | Framer Motion v12 + GSAP v3 |
| Smooth Scroll | Lenis v1 |
| State Management | Zustand v5 |
| Data Fetching | Axios v1 + TanStack Query v5 |
| Forms | React Hook Form v7 + Zod v4 |
| Charts | Recharts v3 |
| Auth Client | Better Auth v1.6 |
| Date Utilities | date-fns v4 |
| Icons | Lucide React v1 |
| Theme | next-themes v0.4 (Dark/Light mode) |
| Markdown | react-markdown v10 |

---

## 📂 Frontend Folder Structure

```
ai_social_media_content_saas_client/
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── page.tsx                # Landing / Home page
│   │   ├── layout.tsx              # Root layout
│   │   ├── globals.css             # Global styles + CSS variables
│   │   │
│   │   ├── (auth)/                 # Auth route group
│   │   │   ├── login/              # Login page
│   │   │   └── register/           # Register page
│   │   │
│   │   ├── dashboard/              # Protected dashboard
│   │   │   ├── page.tsx            # Dashboard home
│   │   │   ├── layout.tsx          # Dashboard layout + sidebar
│   │   │   ├── analytics/          # Analytics page
│   │   │   ├── billing/            # Billing & plans page
│   │   │   ├── chat/               # AI Chat assistant
│   │   │   ├── generator/          # AI Content generator
│   │   │   ├── history/            # Content history
│   │   │   ├── referral/           # Referral program
│   │   │   ├── settings/           # User settings & profile
│   │   │   ├── teams/              # Team management
│   │   │   ├── templates/          # User saved templates
│   │   │   └── workflows/          # AI workflows
│   │   │
│   │   ├── templates/              # Public explore templates
│   │   ├── about/                  # About us page
│   │   ├── contact/                # Contact page
│   │   ├── pricing/                # Standalone pricing page
│   │   ├── privacy/                # Privacy policy
│   │   └── terms/                  # Terms of service
│   │
│   ├── components/
│   │   ├── ai/                     # AI-specific components
│   │   ├── cards/                  # Reusable card components
│   │   ├── charts/                 # Chart components (Recharts)
│   │   ├── dashboard/              # Dashboard widgets
│   │   ├── forms/                  # Form components
│   │   ├── landing/                # Landing page sections
│   │   │   ├── hero-section.tsx
│   │   │   ├── hero-dashboard-preview.tsx
│   │   │   ├── features-section.tsx
│   │   │   ├── pricing-section.tsx
│   │   │   ├── testimonials-section.tsx
│   │   │   ├── faq-section.tsx     # FAQ + YouTube video embed
│   │   │   ├── integrations-section.tsx
│   │   │   ├── statistics-section.tsx
│   │   │   └── cta-section.tsx
│   │   ├── layout/                 # Navbar + Footer + Sidebar
│   │   ├── marketing/              # Marketing components
│   │   ├── notifications-dropdown.tsx
│   │   ├── shared/                 # Shared UI components
│   │   ├── tables/                 # Table components
│   │   ├── templates/              # Template card components
│   │   ├── theme-toggle.tsx        # Dark/Light mode toggle
│   │   └── ui/                     # shadcn/ui base components
│   │
│   ├── lib/
│   │   ├── api.ts                  # Axios instance + interceptors
│   │   └── auth-client.ts          # Better Auth client config
│   │
│   ├── hooks/                      # Custom React hooks
│   ├── store/                      # Zustand global state
│   ├── types/                      # TypeScript type definitions
│   ├── schemas/                    # Zod validation schemas
│   ├── services/                   # API service layer
│   ├── providers/                  # React context providers
│   ├── features/                   # Feature-based modules
│   ├── styles/                     # Additional styles
│   └── utils/                      # Utility functions
│
├── public/
│   └── images/                     # Template covers + assets
│       ├── template-cover.png      # Default template image
│       ├── Instagram Carousel.png
│       ├── LinkedIn Storytellings.jpg
│       ├── Twitter Thread.jpg
│       ├── TikTok Hook Generator.jpeg
│       ├── Product Launch Announce.png
│       ├── SEO Blog Outline.png
│       ├── YouTube Video Description.jpg
│       ├── Email Newsletter Intro.png
│       ├── auth-bg.png
│       └── logo.png
│
├── package.json
├── next.config.ts
└── tsconfig.json
```

---

## 🏠 Landing Page Sections

| Section | Component | Description |
|---|---|---|
| Hero | `hero-section.tsx` | Headline, CTA buttons, animated dashboard preview |
| Integrations | `integrations-section.tsx` | Platform logos marquee |
| Features | `features-section.tsx` | Core feature cards with icons |
| Statistics | `statistics-section.tsx` | Social proof numbers |
| Testimonials | `testimonials-section.tsx` | Customer review cards |
| Pricing | `pricing-section.tsx` | Free / Pro / Business plan cards |
| FAQ + Video | `faq-section.tsx` | Accordion FAQ + YouTube demo embed |
| CTA | `cta-section.tsx` | Final conversion call-to-action |

---

## 📊 Dashboard Pages

| Route | Page | Description |
|---|---|---|
| `/dashboard` | Home | Overview stats, recent activity, quick actions |
| `/dashboard/generator` | AI Generator | Multi-type AI content generator |
| `/dashboard/chat` | AI Chat | Persistent AI chat assistant |
| `/dashboard/templates` | Templates | Create, edit, delete saved prompt templates |
| `/dashboard/workflows` | Workflows | AI workflow automation builder |
| `/dashboard/analytics` | Analytics | Usage charts and generation stats |
| `/dashboard/history` | History | Full AI generation history with search |
| `/dashboard/billing` | Billing | Subscription plans + Stripe portal |
| `/dashboard/teams` | Teams | Invite & manage team members |
| `/dashboard/referral` | Referral | Referral link, stats, rewards tracking |
| `/dashboard/settings` | Settings | Profile, password, preferences |

---

## 🧩 Design System

**Color Palette:**

| Mode | Primary | Background | Surface |
|---|---|---|---|
| Light | Emerald `#059669` | Slate `#F8FAFC` | White `#FFFFFF` |
| Dark | Neon Lime `#B7FF3C` | Near-Black `#09090B` | Dark `#18181B` |

**Typography:** System font-sans (Geist)

**Component Library:** shadcn/ui with custom variants:
- `default` — Lime gradient button
- `premium` — Lime→Cyan gradient with glow shadow
- `outline` — Border button with hover scale
- `secondary` — Muted fill button
- `ghost` — Transparent hover button
- `destructive` — Red danger button

**Animations:**
- Page entrance with Framer Motion (fade + slide)
- Floating badge animations on hero section
- Hover scale effects on cards and buttons
- Smooth scroll via `scroll-behavior: smooth`
- Template card image zoom on hover

---

## 🗺 Public Pages

| Route | Page |
|---|---|
| `/` | Landing / Home |
| `/templates` | Explore AI Templates |
| `/about` | About Us |
| `/contact` | Contact |
| `/pricing` | Pricing Plans |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `/login` | Sign In |
| `/register` | Sign Up |

---

## 🔌 Explore Templates

Public template library at `/templates` with 8 pre-built AI templates:

| Template | Category | Type |
|---|---|---|
| Viral Twitter Thread | Twitter | Free |
| Instagram Carousel Text | Instagram | Free |
| LinkedIn Storytelling | LinkedIn | Pro |
| TikTok Hook Generator | TikTok | Free |
| Product Launch Announce | Marketing | Free |
| SEO Blog Outline | Blog | Pro |
| YouTube Video Description | YouTube | Free |
| Email Newsletter Intro | Email | Free |

---

# ==========================================
# 🔌 API REFERENCE
# ==========================================

## Base URL
```
Development:  http://localhost:5000/api
Production:   https://your-domain.com/api
```

## Auth Endpoints
```
POST   /auth/sign-up/email          Register new user
POST   /auth/sign-in/email          Login with email
POST   /auth/sign-out               Logout
GET    /auth/get-session            Get current session
GET    /auth/sign-in/social         Google OAuth
POST   /auth/forget-password        Send reset email
POST   /auth/reset-password         Reset password
```

## AI Endpoints
```
POST   /ai/generate                 Generate AI content
GET    /ai/history                  Get generation history
DELETE /ai/history/:id              Delete generation
GET    /ai/usage                    Get usage stats
POST   /ai/chat                     Send AI chat message
GET    /ai/chat/history             Get chat history
```

## Templates Endpoints
```
GET    /templates                   List user templates
POST   /templates                   Create template
PUT    /templates/:id               Update template
DELETE /templates/:id               Delete template
```

## Billing Endpoints
```
GET    /billing/subscription        Get subscription status
POST   /billing/create-checkout     Start Stripe checkout
POST   /billing/create-portal       Open billing portal
POST   /billing/verify-session      Verify checkout session
POST   /payments/webhook            Stripe webhook handler
```

## Analytics Endpoints
```
GET    /analytics/overview          Get analytics overview
GET    /analytics/generations       Generation breakdown
GET    /analytics/usage             Usage metrics over time
```

## Teams Endpoints
```
GET    /teams                       Get team members
POST   /teams/invite                Invite member
DELETE /teams/:memberId             Remove member
```

## Referral Endpoints
```
GET    /referral                    Get referral info + link
GET    /referral/stats              Get referral statistics
```

## Notifications Endpoints
```
GET    /notifications               Get all notifications
PATCH  /notifications/:id/read      Mark as read
PATCH  /notifications/read-all      Mark all as read
DELETE /notifications/:id           Delete notification
```

## API Response Format

**Success:**
```json
{
  "success": true,
  "data": {},
  "message": "OK"
}
```

**Paginated:**
```json
{
  "success": true,
  "data": {
    "items": [],
    "total": 100,
    "page": 1,
    "limit": 10
  }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Unauthorized",
  "errors": []
}
```

---

# ==========================================
# ⚙️ ENVIRONMENT VARIABLES
# ==========================================

## Backend `.env`

```env
# Server
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000

# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret

# Better Auth
BETTER_AUTH_SECRET=your_auth_secret
BETTER_AUTH_URL=http://localhost:5000

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# AI Providers
OPENAI_API_KEY=your_openai_key
GEMINI_API_KEY=your_gemini_key

# Stripe
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
STRIPE_PRO_PRICE_ID=price_xxxxx
STRIPE_BUSINESS_PRICE_ID=price_xxxxx

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@email.com
EMAIL_PASS=your_app_password

# Sentry
SENTRY_DSN=your_sentry_dsn
```

## Frontend `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:5000
```

---

# ==========================================
# 🚀 GETTING STARTED
# ==========================================

## Prerequisites

- Node.js v20+
- pnpm v10+
- PostgreSQL v15+
- Redis v7+ (optional, gracefully skipped)
- Stripe CLI (for local webhook testing)

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/ai-social-media-saas.git
cd AI_Social_Media_Content_SaaS
```

## 2. Start the Backend

```bash
cd AI_Social_Media_Content_SaaS_Server
pnpm install
cp .env.example .env   # Fill in your env vars
pnpm dev
```

The server will start at `http://localhost:5000`

## 3. Start the Frontend

```bash
cd ai_social_media_content_saas_client
pnpm install
cp .env.example .env.local   # Fill in your env vars
pnpm dev
```

The client will start at `http://localhost:3000`

## 4. Run Database Migrations

```bash
cd AI_Social_Media_Content_SaaS_Server
npx prisma migrate dev
pnpm seed:admin
```

## 5. Forward Stripe Webhooks (Dev)

```bash
pnpm stripe:webhook
```

---

# ==========================================
# 🌐 DEPLOYMENT
# ==========================================

## Backend Hosting
- **Railway** — Recommended for Node.js + Docker deployments
- **Docker** — Containerized production image
- Set all environment variables in Railway dashboard

## Frontend Hosting
- **Vercel** — Recommended for Next.js (zero-config)
- Set `NEXT_PUBLIC_API_URL` to your backend production URL

## Database
- **Neon** — Serverless PostgreSQL (free tier available)

## Redis
- **Upstash** — Serverless Redis (free tier available)

## Monitoring
- **Sentry** — Error tracking + performance monitoring
- **PostHog** — Product analytics

---

# ==========================================
# 🗺 ROADMAP
# ==========================================

| Feature | Status |
|---|---|
| Core Auth + Dashboard | ✅ Complete |
| AI Content Generator | ✅ Complete |
| AI Chat Assistant | ✅ Complete |
| Billing + Stripe | ✅ Complete |
| Templates Library | ✅ Complete |
| Team Collaboration | ✅ Complete |
| Referral System | ✅ Complete |
| Analytics Dashboard | ✅ Complete |
| Content History | ✅ Complete |
| Notifications System | ✅ Complete |
| Public Landing Page | ✅ Complete |
| Explore Templates Page | ✅ Complete |
| Google OAuth | ✅ Complete |
| AI Workflow Automation | 🚧 In Progress |
| Content Calendar | 🔜 Planned |
| Admin Panel | 🔜 Planned |
| Multi-language Support | 🔜 Planned |
| Mobile App (React Native) | 🔜 Planned |

---

## 📄 License

This project is proprietary. All rights reserved.

---

> Built with ❤️ by the NextGeN AI Team
