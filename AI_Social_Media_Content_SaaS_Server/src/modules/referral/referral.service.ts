import { prisma } from "../../lib/prisma";
export const getReferralLink = async (userId: string) => {
  let referral = await prisma.referral.findFirst({ where: { referrerId: userId, referredUserId: null } });

  if (!referral) {
    referral = await prisma.referral.create({
      data: { referrerId: userId },
    });
  }

  return {
    referralCode: referral.id,
    referralLink: `/register?ref=${referral.id}`,
    earnings: referral.earnings,
  };
};

export const getReferralStats = async (userId: string) => {
  const referrals = await prisma.referral.findMany({
    where: { referrerId: userId, referredUserId: { not: null } },
    orderBy: { createdAt: "desc" },
  });

  const totalEarnings = referrals.reduce((sum, r) => sum + r.earnings, 0);
  return {
    totalReferrals: referrals.length,
    totalEarnings,
    referrals,
  };
};

export const processReferral = async (referralCode: string, newUserId: string) => {
  const referral = await prisma.referral.findFirst({
    where: { id: referralCode, referredUserId: null },
  });

  if (!referral || referral.referrerId === newUserId) return;

  await prisma.referral.update({
    where: { id: referral.id },
    data: { referredUserId: newUserId, earnings: 5.0 },
  });
};
