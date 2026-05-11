import "dotenv/config";
import { prisma } from "../lib/prisma";
import { randomUUID } from "crypto";

async function seedRoles() {
  const rolesToSeed = [
    { email: "user@example.com", name: "Demo User", role: "USER" },
    { email: "admin@example.com", name: "Demo Admin", role: "ADMIN" },
    { email: "manager@example.com", name: "Demo Manager", role: "MANAGER" },
  ];
  
  const password = "12345678";

  console.log("🌱 Seeding demo accounts...");

  const { hashPassword } = await import("better-auth/crypto");
  const hashedPassword = await hashPassword(password);

  for (const acc of rolesToSeed) {
    let user = await prisma.user.findUnique({ where: { email: acc.email } });

    if (!user) {
      user = await prisma.user.create({
        data: {
          id: randomUUID(),
          name: acc.name,
          email: acc.email,
          emailVerified: true,
          role: acc.role as any,
          status: "ACTIVE",
        },
      });

      // Create PRO subscription for testing purposes
      await prisma.subscription.create({
        data: { userId: user.id, plan: "PRO" as any, status: "active" },
      });

      console.log(`✅ Created: ${acc.email} (${acc.role})`);
    } else {
      await prisma.user.update({
        where: { id: user.id },
        data: { role: acc.role as any, emailVerified: true, status: "ACTIVE", name: acc.name },
      });

      console.log(`✅ Updated: ${acc.email} (${acc.role})`);
    }

    await prisma.account.deleteMany({
      where: { userId: user.id, providerId: "credential" },
    });

    await prisma.account.create({
      data: {
        id: randomUUID(),
        accountId: user.id,
        providerId: "credential",
        userId: user.id,
        password: hashedPassword,
      },
    });
  }

  console.log(`\n🎉 Seed complete! All passwords are: ${password}\n`);
  await prisma.$disconnect();
}

seedRoles().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
