interface CaptionPromptInput {
  topic: string;
  tone: string;
  audience: string;
  length: string;
  hashtags: boolean;
}

export const buildCaptionPrompt = (data: CaptionPromptInput) => {
  return `
You are an expert social media marketer.

Generate an engaging Instagram caption.

Topic: ${data.topic}
Tone: ${data.tone}
Audience: ${data.audience}
Length: ${data.length}

Requirements:
- Make it engaging
- Use emojis if appropriate
- Add CTA
${data.hashtags ? "- Include hashtags" : ""}

Return only the caption.
`;
};
