import "dotenv/config";
import { prisma } from "../lib/prisma";
import { randomUUID } from "crypto";

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL ?? "admin@aicontent.com";
  const password = process.env.ADMIN_PASSWORD ?? "Admin@123456";
  const name = "Platform Admin";

  console.log("🌱 Seeding admin user...");

  // Use better-auth's own hashPassword (Node scrypt — same algo used during sign-in verification)
  // tsx handles ESM dynamic imports natively
  const { hashPassword } = await import("better-auth/crypto");
  const hashedPassword = await hashPassword(password);

  let user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    // Create the user record
    user = await prisma.user.create({
      data: {
        id: randomUUID(),
        name,
        email,
        emailVerified: true,
        role: "ADMIN",
        status: "ACTIVE",
      },
    });

    // Create BUSINESS subscription
    await prisma.subscription.create({
      data: { userId: user.id, plan: "BUSINESS" as any, status: "active" },
    });

    console.log(`✅ Admin user created: ${email}`);
  } else {
    // Ensure existing user has ADMIN role
    await prisma.user.update({
      where: { id: user.id },
      data: { role: "ADMIN", emailVerified: true, status: "ACTIVE" },
    });

    // Upsert BUSINESS subscription
    await prisma.subscription.upsert({
      where: { userId: user.id },
      update: { plan: "BUSINESS" as any, status: "active" },
      create: { userId: user.id, plan: "BUSINESS" as any, status: "active" },
    });

    console.log(`✅ Existing user ${email} updated to ADMIN`);
  }

  // Delete any existing credential accounts (may have wrong hash from previous runs)
  await prisma.account.deleteMany({
    where: { userId: user.id, providerId: "credential" },
  });

  // Create fresh credential account with correct scrypt hash
  await prisma.account.create({
    data: {
      id: randomUUID(),
      accountId: user.id,     // better-auth uses userId as accountId for credential provider
      providerId: "credential",
      userId: user.id,
      password: hashedPassword, // scrypt hash — matches ctx.context.password.hash()
    },
  });

  console.log(`   Email:    ${email}`);
  console.log(`   Password: ${password}`);
  console.log(`   ⚠️  Change this password immediately in production!`);

  await prisma.$disconnect();
}

seedAdmin().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
