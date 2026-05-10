import { prisma } from "../../lib/prisma";
import { getCachedAIResponse, setCachedAIResponse } from "../../cache/ai.cache";
import { generateWithGemini } from "./providers/gemini.provider";
import { generateWithOpenAI } from "./providers/openai.provider";
import { buildCaptionPrompt, CaptionPromptInput } from "./prompts/caption.prompt";
import { buildBlogPrompt, BlogPromptInput } from "./prompts/blog.prompt";
import { buildHashtagPrompt, HashtagPromptInput } from "./prompts/hashtag.prompt";
import { buildRewritePrompt, RewritePromptInput, buildToneChangePrompt, TonePromptInput } from "./prompts/rewrite.prompt";
import { buildCalendarPrompt, CalendarPromptInput } from "./prompts/calendar.prompt";
import { buildWorkflowPrompt, WorkflowPromptInput } from "./prompts/workflow.prompt";
import logger from "../../lib/logger";

// ─── AI Router with Automatic Provider Fallback ───────────────────────────────

const generate = async (prompt: string, _plan: string, _preferOpenAI = false): Promise<string> => {
  const errors: string[] = [];

  // 1️⃣ Try OpenAI first if key is available (fastest and most reliable)
  if (process.env.OPENAI_API_KEY) {
    try {
      logger.info("AI: Trying OpenAI (gpt-4o-mini)...");
      return await generateWithOpenAI(prompt, "gpt-4o-mini");
    } catch (err: any) {
      const msg = err?.message ?? String(err);
      logger.warn({ err: msg }, "AI: OpenAI failed, falling back...");
      errors.push(`OpenAI: ${msg}`);
    }
  }

  // 2️⃣ Try Gemini 2.5 Flash (available on new accounts, separate quota)
  if (process.env.GEMINI_API_KEY) {
    try {
      logger.info("AI: Trying Gemini 2.5 Flash...");
      return await generateWithGemini(prompt, "gemini-2.5-flash");
    } catch (err: any) {
      const msg = err?.message ?? String(err);
      logger.warn({ err: msg }, "AI: Gemini 2.5 Flash failed, trying 1.5...");
      errors.push(`Gemini 2.5 Flash: ${msg}`);
    }
  }

  // 3️⃣ Try Gemini 1.5 Flash as fallback
  if (process.env.GEMINI_API_KEY) {
    try {
      logger.info("AI: Trying Gemini 1.5 Flash...");
      return await generateWithGemini(prompt, "gemini-1.5-flash");
    } catch (err: any) {
      const msg = err?.message ?? String(err);
      logger.warn({ err: msg }, "AI: Gemini 1.5 Flash failed.");
      errors.push(`Gemini 1.5 Flash: ${msg}`);
    }
  }

  throw new Error(
    `All AI providers failed. Please check your API keys and quotas.\n${errors.join("\n")}`
  );
};

// ─── Track usage ──────────────────────────────────────────────────────────────

/** Rough token estimate: ~4 chars per token (industry standard approximation) */
const estimateTokens = (text: string): number => Math.ceil(text.length / 4);

const trackUsage = async (
  userId: string,
  type: string,
  prompt: string,
  result: string,
  metadata: { tone?: string; platform?: string; tokensUsed?: number; model?: string } = {},
) => {
  // If tokensUsed not explicitly provided, estimate from prompt + result length
  const tokensUsed = metadata.tokensUsed ?? estimateTokens(prompt + result);

  await prisma.contentGeneration.create({
    data: {
      userId,
      type: type as any,
      prompt,
      result,
      ...(metadata.tone !== undefined && { tone: metadata.tone }),
      ...(metadata.platform !== undefined && { platform: metadata.platform }),
      tokensUsed,
      model: metadata.model ?? "gemini-2.0-flash",
    },
  });
};

// ─── Caption Generator ────────────────────────────────────────────────────────

export const generateCaption = async (userId: string, data: CaptionPromptInput, plan = "FREE") => {
  const prompt = buildCaptionPrompt(data);
  const cacheKey = { type: "caption", ...data };

  const cached = await getCachedAIResponse(cacheKey);
  if (cached) return { result: cached, cached: true };

  const result = await generate(prompt, plan);
  await setCachedAIResponse(cacheKey, result);
  await trackUsage(userId, "CAPTION", prompt, result, {
    tone: data.tone,
    platform: data.platform,
    model: "gemini-2.0-flash",
  });

  return { result, cached: false };
};

// ─── Blog Generator ───────────────────────────────────────────────────────────

export const generateBlog = async (userId: string, data: BlogPromptInput, plan = "FREE") => {
  const prompt = buildBlogPrompt(data);
  const result = await generate(prompt, plan, true);
  await trackUsage(userId, "BLOG", prompt, result, {
    model: plan === "PRO" || plan === "BUSINESS" ? "gpt-4o-mini" : "gemini-2.0-flash",
  });
  return { result };
};

// ─── Hashtag Generator ────────────────────────────────────────────────────────

export const generateHashtags = async (userId: string, data: HashtagPromptInput, plan = "FREE") => {
  const prompt = buildHashtagPrompt(data);
  const cacheKey = { type: "hashtag", ...data };

  const cached = await getCachedAIResponse(cacheKey);
  if (cached) return { result: JSON.parse(cached) as object, cached: true };

  const raw = await generate(prompt, plan);
  let result: object;
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    result = jsonMatch ? (JSON.parse(jsonMatch[0]) as object) : { hashtags: [], raw };
  } catch {
    result = { hashtags: [], raw };
  }

  await setCachedAIResponse(cacheKey, JSON.stringify(result));
  await trackUsage(userId, "HASHTAG", prompt, JSON.stringify(result), { platform: data.platform });
  return { result, cached: false };
};

// ─── Content Rewriter ─────────────────────────────────────────────────────────

export const rewriteContent = async (userId: string, data: RewritePromptInput, plan = "FREE") => {
  const prompt = buildRewritePrompt(data);
  const result = await generate(prompt, plan);
  await trackUsage(userId, "AD_COPY", prompt, result, {
    ...(data.platform !== undefined && { platform: data.platform }),
  });
  return { result };
};

// ─── Tone Changer ─────────────────────────────────────────────────────────────

export const changeTone = async (userId: string, data: TonePromptInput, plan = "FREE") => {
  const prompt = buildToneChangePrompt(data);
  const result = await generate(prompt, plan);
  await trackUsage(userId, "CAPTION", prompt, result, {
    tone: data.targetTone,
    ...(data.platform !== undefined && { platform: data.platform }),
  });
  return { result };
};

// ─── Content Calendar ─────────────────────────────────────────────────────────

export const generateCalendar = async (userId: string, data: CalendarPromptInput, plan = "FREE") => {
  const prompt = buildCalendarPrompt(data);
  const raw = await generate(prompt, plan, true);
  let result: object;
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    result = jsonMatch ? (JSON.parse(jsonMatch[0]) as object) : { calendar: [], raw };
  } catch {
    result = { calendar: [], raw };
  }
  await trackUsage(userId, "SCRIPT", prompt, JSON.stringify(result), { platform: data.platform });
  return { result };
};

// ─── Full Workflow ─────────────────────────────────────────────────────────────

export const runWorkflow = async (userId: string, data: WorkflowPromptInput, plan = "FREE") => {
  const prompt = buildWorkflowPrompt(data);
  const raw = await generate(prompt, plan, true);
  let result: object;
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    result = jsonMatch ? (JSON.parse(jsonMatch[0]) as object) : { raw };
  } catch {
    result = { raw };
  }
  await trackUsage(userId, "THREAD", prompt, JSON.stringify(result), {
    ...(data.tone !== undefined && { tone: data.tone }),
    platform: data.platform,
  });
  return { result };
};

// ─── History ──────────────────────────────────────────────────────────────────

export const getContentHistory = async (userId: string, page = 1, limit = 20, type?: string) => {
  const skip = (page - 1) * limit;
  const where = { userId, ...(type && { type: type as any }) };
  const [items, total] = await Promise.all([
    prisma.contentGeneration.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
    prisma.contentGeneration.count({ where }),
  ]);
  return { items, total, page, limit };
};
