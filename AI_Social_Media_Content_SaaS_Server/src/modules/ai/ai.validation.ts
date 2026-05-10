import { z } from "zod";
import { SUPPORTED_PLATFORMS, SUPPORTED_TONES } from "../../constants/ai.constants";

export const generateCaptionSchema = z.object({
  topic: z.string().min(3, "Topic must be at least 3 characters").max(500),
  tone: z.enum(SUPPORTED_TONES),
  platform: z.enum(SUPPORTED_PLATFORMS),
  audience: z.string().max(200).optional(),
  length: z.enum(["short", "medium", "long"]).optional().default("medium"),
  hashtags: z.boolean().optional().default(true),
  cta: z.string().max(200).optional(),
});

export const generateBlogSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(300),
  keywords: z.array(z.string()).max(10).optional(),
  tone: z.enum(SUPPORTED_TONES).optional(),
  wordCount: z.number().int().min(300).max(5000).optional().default(800),
  targetAudience: z.string().max(200).optional(),
  outline: z.array(z.string()).max(10).optional(),
});

export const generateHashtagsSchema = z.object({
  topic: z.string().min(2).max(200),
  platform: z.enum(SUPPORTED_PLATFORMS),
  niche: z.string().max(100).optional(),
  count: z.number().int().min(5).max(50).optional().default(20),
  includeVariants: z.boolean().optional().default(true),
});

export const rewriteContentSchema = z.object({
  content: z.string().min(10, "Content must be at least 10 characters").max(5000),
  style: z.string().max(100).optional(),
  platform: z.enum(SUPPORTED_PLATFORMS).optional(),
  preserveMeaning: z.boolean().optional().default(true),
});

export const changeToneSchema = z.object({
  content: z.string().min(10).max(5000),
  targetTone: z.enum(SUPPORTED_TONES),
  platform: z.enum(SUPPORTED_PLATFORMS).optional(),
});

export const generateCalendarSchema = z.object({
  topic: z.string().min(3).max(200),
  platform: z.enum(SUPPORTED_PLATFORMS),
  duration: z.number().int().min(1).max(90).default(30),
  postsPerDay: z.number().int().min(1).max(5).optional().default(1),
  tone: z.enum(SUPPORTED_TONES).optional(),
  goals: z.string().max(300).optional(),
});

export const runWorkflowSchema = z.object({
  topic: z.string().min(3).max(200),
  platform: z.enum(SUPPORTED_PLATFORMS),
  tone: z.enum(SUPPORTED_TONES).optional(),
  audience: z.string().max(200).optional(),
  includeHashtags: z.boolean().optional().default(true),
  includeCTA: z.boolean().optional().default(true),
});

export const historyQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  type: z.string().optional(),
});
