export interface WorkflowPromptInput {
  topic: string;
  platform: string;
  tone?: string;
  audience?: string;
  includeHashtags?: boolean;
  includeCTA?: boolean;
}

export const buildWorkflowPrompt = (data: WorkflowPromptInput): string => {
  return `You are an expert social media marketer and content strategist.

Create a complete, production-ready social media content package for the following topic:

**Topic:** ${data.topic}
**Platform:** ${data.platform}
**Tone:** ${data.tone ?? "Professional"}
**Target Audience:** ${data.audience ?? "General audience"}

Generate ALL of the following components in one comprehensive response:

Return the result as a JSON object with this exact structure:
{
  "hook": "A powerful attention-grabbing opening line (max 15 words)",
  "caption": "Full engaging ${data.platform} caption (150-200 words)",
  "hashtags": ${data.includeHashtags !== false ? `["#tag1", "#tag2", ... (15 hashtags)]` : "[]"},
  "cta": ${data.includeCTA !== false ? `"A compelling call-to-action"` : '""'},
  "contentIdeas": ["3 additional content angle ideas for this topic"],
  "bestTimeToPost": "Best time to post on ${data.platform}",
  "engagementTip": "One specific tip to boost engagement for this post"
}

Ensure all content is:
- Platform-optimized for ${data.platform}
- In the ${data.tone ?? "Professional"} tone
- Targeted at ${data.audience ?? "general audience"}
- Ready to post immediately

Return ONLY the JSON object, no explanations.`;
};
