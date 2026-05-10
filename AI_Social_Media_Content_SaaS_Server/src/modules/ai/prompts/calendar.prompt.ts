export interface CalendarPromptInput {
  topic: string;
  platform: string;
  duration: number; // days
  postsPerDay?: number;
  tone?: string;
  goals?: string;
}

export const buildCalendarPrompt = (data: CalendarPromptInput): string => {
  const postsPerDay = data.postsPerDay ?? 1;
  const totalPosts = data.duration * postsPerDay;

  return `You are an expert social media strategist and content planner.

Create a detailed ${data.duration}-day content calendar for the following:

**Topic/Brand:** ${data.topic}
**Platform:** ${data.platform}
**Duration:** ${data.duration} days
**Posts Per Day:** ${postsPerDay} (Total: ${totalPosts} posts)
**Content Tone:** ${data.tone ?? "Professional and engaging"}
**Goals:** ${data.goals ?? "Increase engagement and grow following"}

Requirements:
- Each post should have a distinct angle/theme
- Vary content types: educational, entertaining, promotional, user-generated, behind-the-scenes
- Include relevant themes and trends
- Space out promotional content (max 20% of posts)
- Include engagement-driving questions and polls
- Consider the day of the week for post themes

Return the result as a JSON array with this exact structure:
{
  "calendar": [
    {
      "day": 1,
      "date": "Day 1",
      "theme": "Theme name",
      "contentType": "Educational|Entertaining|Promotional|Engagement|Story",
      "postIdea": "Detailed description of what to post",
      "caption": "A sample caption for this post",
      "suggestedTime": "09:00 AM",
      "hashtags": ["#tag1", "#tag2", "#tag3"]
    }
  ],
  "strategy": "Overall strategy summary"
}

Return ONLY the JSON object, no explanations.`;
};
