export const AI_MODELS = {
  OPENAI_DEFAULT: "gpt-4o-mini",
  OPENAI_ADVANCED: "gpt-4o",
  GEMINI_DEFAULT: "gemini-2.0-flash",
  GEMINI_ADVANCED: "gemini-2.5-pro-preview-05-06",
} as const;

export const SUPPORTED_PLATFORMS = [
  "instagram",
  "linkedin",
  "twitter",
  "tiktok",
  "facebook",
  "youtube",
  "threads",
] as const;

export const SUPPORTED_TONES = [
  "professional",
  "casual",
  "funny",
  "emotional",
  "persuasive",
  "inspirational",
  "educational",
  "sarcastic",
] as const;

export const CONTENT_TYPES = [
  "CAPTION",
  "BLOG",
  "HASHTAG",
  "REWRITE",
  "TONE_CHANGE",
  "CALENDAR",
  "WORKFLOW",
  "CHAT",
  "AD_COPY",
  "EMAIL",
  "THREAD",
  "SCRIPT",
] as const;

export const AI_CACHE_TTL = 60 * 60 * 24; // 24 hours in seconds

export type Platform = (typeof SUPPORTED_PLATFORMS)[number];
export type Tone = (typeof SUPPORTED_TONES)[number];
