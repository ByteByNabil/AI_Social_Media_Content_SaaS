import { getStripe } from "../../config/stripe";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../middlewares/errorHandler.middleware";

const PLAN_PRICE_MAP: Record<string, string | undefined> = {
  PRO: process.env.STRIPE_PRO_PRICE_ID,
  BUSINESS: process.env.STRIPE_BUSINESS_PRICE_ID,
};

// ─── Create Stripe Checkout Session ──────────────────────────────────────────

export const createCheckoutSession = async (userId: string, plan: "PRO" | "BUSINESS") => {
  const priceId = PLAN_PRICE_MAP[plan];

  if (!priceId) {
    throw new AppError(
      `Stripe price ID for ${plan} plan is not configured. Please set STRIPE_${plan}_PRICE_ID in .env`,
      500,
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true, name: true },
  });

  if (!user) throw new AppError("User not found", 404);

  const stripe = getStripe();
  const clientUrl = process.env.APP_URL ?? "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "subscription",
    customer_email: user.email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${clientUrl}/dashboard/billing?status=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${clientUrl}/dashboard/billing?status=cancelled`,
    metadata: { userId, plan },
    subscription_data: {
      trial_period_days: 7,
      metadata: { userId, plan },
    },
  });

  return { url: session.url, sessionId: session.id };
};

// ─── Create Billing Portal Session ───────────────────────────────────────────

export const createPortalSession = async (userId: string) => {
  const subscription = await prisma.subscription.findUnique({ where: { userId } });

  if (!subscription?.stripeCustomerId) {
    throw new AppError("No active subscription found", 404);
  }

  const stripe = getStripe();
  const clientUrl = process.env.APP_URL ?? "http://localhost:3000";

  const session = await stripe.billingPortal.sessions.create({
    customer: subscription.stripeCustomerId,
    return_url: `${clientUrl}/dashboard/billing`,
  });

  return { url: session.url };
};

// ─── Get Subscription ─────────────────────────────────────────────────────────

export const getSubscription = async (userId: string) => {
  const subscription = await prisma.subscription.findUnique({
    where: { userId },
    select: {
      plan: true,
      status: true,
      currentPeriodEnd: true,
      cancelAtPeriodEnd: true,
      trialEndsAt: true,
      stripeCustomerId: true,
    },
  });

  return subscription ?? { plan: "FREE", status: "active", currentPeriodEnd: null };
};

// ─── Verify Stripe Session (Webhook-free activation) ─────────────────────────

export const verifySession = async (userId: string, sessionId: string) => {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status !== "paid" && session.status !== "complete") {
    throw new AppError("Payment not completed", 400);
  }

  const metaUserId = session.metadata?.userId;
  if (metaUserId !== userId) {
    throw new AppError("Session does not belong to this user", 403);
  }

  const plan = (session.metadata?.plan ?? "PRO") as string;

  await prisma.subscription.upsert({
    where: { userId },
    update: {
      plan: plan as any,
      status: "active",
      stripeCustomerId: session.customer as string,
      stripeSubId: session.subscription as string,
    },
    create: {
      userId,
      plan: plan as any,
      status: "active",
      stripeCustomerId: session.customer as string,
      stripeSubId: session.subscription as string,
    },
  });

  return { plan, status: "active" };
};
