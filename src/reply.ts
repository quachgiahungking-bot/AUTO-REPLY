import Anthropic from '@anthropic-ai/sdk';
import { config } from './config';

const anthropic = new Anthropic({
  apiKey: config.anthropicApiKey || 'placeholder-key',
});

export const generateReply = async (commentText: string, intent: string): Promise<string> => {
  if (!config.anthropicApiKey) {
    console.log('[Claude AI] Missing API key. Simulating reply.');
    return `Thank you for your interest! We see you are interested in ${intent}. Please check your DMs!`;
  }

  try {
    const prompt = `You are an AI assistant for a luxury brand.
    A user has commented on our Facebook post: "${commentText}"
    We have classified their intent as: "${intent}"
    
    Please generate a short, professional, and elegant response to this comment.
    Do not include any placeholders, just the response text.`;

    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 150,
      temperature: 0.7,
      system: "You are a professional social media manager for a luxury brand.",
      messages: [
        { role: "user", content: prompt }
      ]
    });
    
    if (response.content[0].type === 'text') {
      return response.content[0].text;
    }
    
    return "Thank you for reaching out. We will get back to you shortly.";
  } catch (error) {
    console.error('[Claude AI] Error generating reply:', error);
    return "Thank you for reaching out. We will get back to you shortly.";
  }
};
