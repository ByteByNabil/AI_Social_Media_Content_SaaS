export interface CaptionPromptInput {
  topic: string;
  tone: string;
  platform: string;
  audience?: string;
  length?: string;
  hashtags?: boolean;
  cta?: string;
}

export const buildCaptionPrompt = (data: CaptionPromptInput): string => {
  return `You are an expert social media marketer specializing in viral ${data.platform} content.

Generate a highly engaging ${data.platform} caption for the following:

**Topic:** ${data.topic}
**Tone:** ${data.tone}
**Target Audience:** ${data.audience ?? "General audience"}
**Length:** ${data.length ?? "Medium (100-150 words)"}
${data.cta ? `**Call to Action:** ${data.cta}` : ""}

Requirements:
- Make it authentic and platform-native for ${data.platform}
- Use relevant emojis strategically
- Include a compelling hook in the first line
- Add a clear CTA at the end
${data.hashtags ? "- Add 10-15 highly relevant hashtags at the bottom" : "- Do NOT include hashtags"}
- Match the ${data.tone} tone perfectly

Return ONLY the caption text, no explanations.`;
};
