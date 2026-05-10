export interface BlogPromptInput {
  title: string;
  keywords?: string[];
  tone?: string;
  wordCount?: number;
  targetAudience?: string;
  outline?: string[];
}

export const buildBlogPrompt = (data: BlogPromptInput): string => {
  return `You are an expert SEO content writer and digital marketing specialist.

Write a comprehensive, SEO-optimized blog article with the following specifications:

**Title:** ${data.title}
**Target Keywords:** ${data.keywords?.join(", ") ?? "Derived from title"}
**Tone:** ${data.tone ?? "Professional and informative"}
**Word Count:** ${data.wordCount ?? 800}-${(data.wordCount ?? 800) + 200} words
**Target Audience:** ${data.targetAudience ?? "Marketing professionals and entrepreneurs"}
${data.outline && data.outline.length > 0 ? `**Outline to follow:**\n${data.outline.map((h, i) => `${i + 1}. ${h}`).join("\n")}` : ""}

Requirements:
- Start with a compelling hook/introduction
- Use proper H2 and H3 headings structure
- Include the primary keyword naturally in the first 100 words
- Use bullet points and numbered lists for readability
- Include actionable tips and insights
- Write a strong conclusion with a CTA
- Optimize for featured snippets with concise, direct answers
- Maintain the specified tone throughout
- Use transition words for flow
- Bold important phrases

Format the output as clean markdown with proper heading hierarchy.
Return ONLY the blog content, no meta commentary.`;
};
