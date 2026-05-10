import { z } from "zod";
import { CONTENT_TYPES } from "../../constants/ai.constants";

export const createTemplateSchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().max(500).optional(),
  type: z.enum(CONTENT_TYPES),
  prompt: z.string().min(10).max(5000),
  isPublic: z.boolean().optional().default(false),
});

export const updateTemplateSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  description: z.string().max(500).optional(),
  prompt: z.string().min(10).max(5000).optional(),
  isPublic: z.boolean().optional(),
});
