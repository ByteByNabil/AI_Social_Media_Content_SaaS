import { prisma } from "../../lib/prisma";
import { AppError } from "../../middlewares/errorHandler.middleware";
import { PLAN_LIMITS, PlanName } from "../../constants/plans";

export const listTeams = async (userId: string) => {
  return prisma.team.findMany({
    where: { OR: [{ ownerId: userId }, { members: { some: { userId } } }] },
    include: {
      owner: { select: { id: true, name: true, image: true } },
      members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
      _count: { select: { members: true } },
    },
    orderBy: { createdAt: "desc" },
  });
};

export const createTeam = async (userId: string, name: string, plan: string) => {
  const limits = PLAN_LIMITS[plan as PlanName];
  if (!limits.canAccessTeams) throw new AppError("Team collaboration requires PRO or BUSINESS plan", 403);

  const existing = await prisma.team.count({ where: { ownerId: userId } });
  if (existing >= 3) throw new AppError("Maximum of 3 teams allowed", 400);

  return prisma.team.create({
    data: { name, ownerId: userId },
    include: {
      owner: { select: { id: true, name: true, image: true } },
      members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
      _count: { select: { members: true } },
    },
  });
};

export const inviteMember = async (teamId: string, ownerId: string, inviteeEmail: string, plan: string) => {
  const team = await prisma.team.findFirst({ where: { id: teamId, ownerId }, include: { members: true } });
  if (!team) throw new AppError("Team not found or access denied", 404);

  const limits = PLAN_LIMITS[plan as PlanName];
  if (team.members.length >= limits.teamMembersMax)
    throw new AppError(`Your plan allows max ${limits.teamMembersMax} members`, 403);

  const invitee = await prisma.user.findUnique({ where: { email: inviteeEmail } });
  if (!invitee) throw new AppError("User not found", 404);
  if (invitee.id === ownerId) throw new AppError("Cannot invite yourself", 400);

  const existing = await prisma.teamMember.findFirst({ where: { teamId, userId: invitee.id } });
  if (existing) throw new AppError("User is already a team member", 409);

  return prisma.teamMember.create({
    data: { teamId, userId: invitee.id, role: "VIEWER" },
    include: { user: { select: { id: true, name: true, email: true, image: true } } },
  });
};

export const removeMember = async (teamId: string, ownerId: string, memberId: string) => {
  const team = await prisma.team.findFirst({ where: { id: teamId, ownerId } });
  if (!team) throw new AppError("Team not found or access denied", 404);
  if (memberId === ownerId) throw new AppError("Cannot remove yourself", 400);

  const member = await prisma.teamMember.findFirst({ where: { teamId, userId: memberId } });
  if (!member) throw new AppError("Member not found", 404);

  return prisma.teamMember.delete({ where: { id: member.id } });
};

export const deleteTeam = async (teamId: string, ownerId: string) => {
  const team = await prisma.team.findFirst({ where: { id: teamId, ownerId } });
  if (!team) throw new AppError("Team not found or access denied", 404);
  return prisma.team.delete({ where: { id: teamId } });
};
