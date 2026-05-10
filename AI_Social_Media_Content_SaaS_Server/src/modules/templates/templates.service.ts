import { prisma } from "../../lib/prisma";
import { AppError } from "../../middlewares/errorHandler.middleware";

export const listTemplates = async (userId: string, page = 1, limit = 20, isPublic?: boolean) => {
  const skip = (page - 1) * limit;
  const where = {
    OR: [{ userId }, { isPublic: true }],
    ...(isPublic !== undefined && { isPublic }),
  };

  const [items, total] = await Promise.all([
    prisma.template.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      include: { user: { select: { id: true, name: true, image: true } } },
    }),
    prisma.template.count({ where }),
  ]);
  return { items, total };
};

export const getTemplateById = async (id: string, userId: string) => {
  const template = await prisma.template.findUnique({ where: { id } });
  if (!template) throw new AppError("Template not found", 404);
  if (!template.isPublic && template.userId !== userId) throw new AppError("Access denied", 403);
  return template;
};

export const createTemplate = async (
  userId: string,
  data: { name: string; description?: string; type: string; prompt: string; isPublic?: boolean },
) => {
  return prisma.template.create({
    data: {
      userId,
      name: data.name,
      description: data.description ?? null,
      type: data.type as any,
      prompt: data.prompt,
      isPublic: data.isPublic ?? false,
    },
  });
};

export const updateTemplate = async (
  id: string,
  userId: string,
  data: Partial<{ name: string; description: string; prompt: string; isPublic: boolean }>,
) => {
  const template = await prisma.template.findUnique({ where: { id } });
  if (!template) throw new AppError("Template not found", 404);
  if (template.userId !== userId) throw new AppError("Access denied", 403);

  return prisma.template.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.prompt !== undefined && { prompt: data.prompt }),
      ...(data.isPublic !== undefined && { isPublic: data.isPublic }),
    },
  });
};

export const deleteTemplate = async (id: string, userId: string) => {
  const template = await prisma.template.findUnique({ where: { id } });
  if (!template) throw new AppError("Template not found", 404);
  if (template.userId !== userId) throw new AppError("Access denied", 403);
  return prisma.template.delete({ where: { id } });
};
