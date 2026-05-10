export interface HashtagPromptInput {
  topic: string;
  platform: string;
  niche?: string;
  count?: number;
  includeVariants?: boolean;
}

export const buildHashtagPrompt = (data: HashtagPromptInput): string => {
  const count = data.count ?? 20;
  return `You are a social media growth expert with deep knowledge of trending hashtags.

Generate ${count} highly effective hashtags for the following:

**Topic:** ${data.topic}
**Platform:** ${data.platform}
**Niche:** ${data.niche ?? "General"}

Requirements:
- Mix of high-volume (1M+ posts), medium-volume (100K-1M), and niche hashtags
- Include trending hashtags relevant to the topic
- All hashtags must be relevant and platform-appropriate
- ${data.includeVariants ? "Include variations and related hashtags" : "Focus on the most impactful hashtags only"}
- Sort from most to least relevant

Return the result as a JSON object with this exact structure:
{
  "hashtags": ["#hashtag1", "#hashtag2", ...],
  "highVolume": ["#tag1", "#tag2"],
  "mediumVolume": ["#tag1", "#tag2"],
  "niche": ["#tag1", "#tag2"]
}

Return ONLY the JSON object, no explanations.`;
};
