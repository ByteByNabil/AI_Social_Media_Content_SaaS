export interface RewritePromptInput {
  content: string;
  style?: string;
  platform?: string;
  preserveMeaning?: boolean;
}

export const buildRewritePrompt = (data: RewritePromptInput): string => {
  return `You are an expert copywriter and content optimizer.

Rewrite the following content to make it more engaging and impactful:

**Original Content:**
${data.content}

**Rewrite Style:** ${data.style ?? "More engaging and compelling"}
**Target Platform:** ${data.platform ?? "General"}
**Preserve Original Meaning:** ${data.preserveMeaning !== false ? "Yes — keep the core message identical" : "No — feel free to improve the narrative"}

Requirements:
- Improve clarity and readability
- Make it more engaging and compelling
- ${data.platform ? `Optimize specifically for ${data.platform}` : "Make it suitable for any platform"}
- Fix any grammatical issues
- Improve sentence flow and variety
- Keep similar length to original
- Maintain the same factual information

Return ONLY the rewritten content, no explanations or comparisons.`;
};

export interface TonePromptInput {
  content: string;
  targetTone: string;
  platform?: string;
}

export const buildToneChangePrompt = (data: TonePromptInput): string => {
  const toneDescriptions: Record<string, string> = {
    professional: "formal, authoritative, and business-appropriate",
    casual: "relaxed, friendly, and conversational",
    funny: "humorous, witty, and entertaining with jokes or wordplay",
    emotional: "heartfelt, empathetic, and emotionally resonant",
    persuasive: "convincing, compelling, and action-driving",
    inspirational: "uplifting, motivational, and empowering",
    educational: "informative, clear, and teaching-focused",
    sarcastic: "ironic, clever, and subtly critical",
  };

  return `You are an expert copywriter specializing in tone adaptation.

Transform the following content to have a ${data.targetTone} tone:

**Original Content:**
${data.content}

**Target Tone:** ${data.targetTone} — ${toneDescriptions[data.targetTone] ?? data.targetTone}
${data.platform ? `**Platform:** ${data.platform}` : ""}

Requirements:
- Completely transform the tone while preserving the core message
- The result should feel natural and authentic for the ${data.targetTone} tone
- Maintain the same general length and structure
- ${data.platform ? `Make it suitable for ${data.platform}` : ""}

Return ONLY the tone-adjusted content, no explanations.`;
};
