import { Request, Response } from "express";
import { getStripe } from "../../config/stripe";
import { prisma } from "../../lib/prisma";
import logger from "../../lib/logger";

// Maps Stripe price IDs to plan names
const getPlanFromPriceId = (priceId: string): string => {
  const map: Record<string, string> = {
    [process.env.STRIPE_PRO_PRICE_ID ?? "__UNSET_PRO__"]: "PRO",
    [process.env.STRIPE_BUSINESS_PRICE_ID ?? "__UNSET_BUSINESS__"]: "BUSINESS",
  };
  return map[priceId] ?? "PRO";
};

export const stripeWebhook = async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"] as string;
  const stripe = getStripe();

  // Use `any` to avoid version-specific Stripe SDK type issues
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let event: any;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    logger.error({ err }, "❌ Webhook signature failed");
    return res.status(400).send(`Webhook Error: ${msg}`);
  }

  logger.info({ type: event.type }, "✅ Stripe webhook received");

  try {
    const obj = event.data.object;

    switch (event.type) {
      // ─── Checkout completed → create/upsert subscription ──────────────────
      case "checkout.session.completed": {
        const userId = obj.metadata?.userId as string | undefined;
        const plan = (obj.metadata?.plan as string | undefined) ?? "PRO";
        if (!userId) break;

        await prisma.subscription.upsert({
          where: { userId },
          update: {
            plan: plan as any,
            status: "active",
            stripeCustomerId: obj.customer as string,
            stripeSubId: obj.subscription as string,
          },
          create: {
            userId,
            plan: plan as any,
            status: "active",
            stripeCustomerId: obj.customer as string,
            stripeSubId: obj.subscription as string,
          },
        });

        logger.info({ userId, plan }, "✅ Subscription created via checkout");
        break;
      }

      // ─── Invoice paid → extend subscription period ─────────────────────────
      case "invoice.paid": {
        const subId = obj.subscription as string | null;
        if (!subId) break;

        const subscription = await stripe.subscriptions.retrieve(subId);
        const periodEnd = (subscription as any).current_period_end as number;

        await prisma.subscription.updateMany({
          where: { stripeSubId: subId },
          data: {
            status: "active",
            currentPeriodEnd: new Date(periodEnd * 1000),
            cancelAtPeriodEnd: (subscription as any).cancel_at_period_end as boolean,
          },
        });

        logger.info({ subId }, "✅ Invoice paid — subscription extended");
        break;
      }

      // ─── Subscription updated → sync plan & status ─────────────────────────
      case "customer.subscription.updated": {
        const subId = obj.id as string;
        const priceId = (obj.items?.data?.[0]?.price?.id as string | undefined) ?? "";
        const plan = getPlanFromPriceId(priceId);

        await prisma.subscription.updateMany({
          where: { stripeSubId: subId },
          data: {
            plan: plan as any,
            status: obj.status as string,
            cancelAtPeriodEnd: obj.cancel_at_period_end as boolean,
            currentPeriodEnd: new Date((obj.current_period_end as number) * 1000),
          },
        });

        logger.info({ subId, plan }, "✅ Subscription updated");
        break;
      }

      // ─── Subscription deleted → downgrade to FREE ──────────────────────────
      case "customer.subscription.deleted": {
        const subId = obj.id as string;

        const sub = await prisma.subscription.findFirst({ where: { stripeSubId: subId } });

        await prisma.subscription.updateMany({
          where: { stripeSubId: subId },
          data: {
            plan: "FREE" as any,
            status: "cancelled",
            stripeSubId: null,
            cancelAtPeriodEnd: false,
          },
        });

        logger.info({ subId }, "✅ Subscription cancelled — downgraded to FREE");
        break;
      }

      default:
        logger.debug({ type: event.type }, "Unhandled webhook event");
    }

    res.json({ received: true });
  } catch (error) {
    logger.error({ error }, "🔥 Webhook processing error");
    return res.status(500).send("Webhook handler failed");
  }
};
