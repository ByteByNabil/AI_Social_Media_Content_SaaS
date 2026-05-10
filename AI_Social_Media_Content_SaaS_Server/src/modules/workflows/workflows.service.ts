import { prisma } from "../../lib/prisma";
import { AppError } from "../../middlewares/errorHandler.middleware";
import { runWorkflow } from "../ai/ai.service";

export const listWorkflows = async (userId: string) => {
  return prisma.workflow.findMany({
    where: { userId },
    include: { steps: { orderBy: { stepOrder: "asc" } } },
    orderBy: { createdAt: "desc" },
  });
};

export const getWorkflowById = async (id: string, userId: string) => {
  const workflow = await prisma.workflow.findFirst({
    where: { id, userId },
    include: { steps: { orderBy: { stepOrder: "asc" } } },
  });
  if (!workflow) throw new AppError("Workflow not found", 404);
  return workflow;
};

export const createWorkflow = async (
  userId: string,
  data: { name: string; description?: string },
) => {
  return prisma.workflow.create({
    data: {
      userId,
      name: data.name,
      description: data.description ?? null,
    },
  });
};

export const deleteWorkflow = async (id: string, userId: string) => {
  const workflow = await prisma.workflow.findFirst({ where: { id, userId } });
  if (!workflow) throw new AppError("Workflow not found", 404);
  return prisma.workflow.delete({ where: { id } });
};

export const executeWorkflow = async (
  id: string,
  userId: string,
  plan: string,
  input: { topic: string; platform: string; tone?: string; audience?: string },
) => {
  const workflow = await prisma.workflow.findFirst({ where: { id, userId } });
  if (!workflow) throw new AppError("Workflow not found", 404);

  const result = await runWorkflow(
    userId,
    { ...input, includeHashtags: true, includeCTA: true },
    plan,
  );

  return { workflowId: id, name: workflow.name, result };
};
