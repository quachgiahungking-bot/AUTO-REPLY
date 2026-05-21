import Anthropic from '@anthropic-ai/sdk';
import { config } from './config';

const anthropic = new Anthropic({
  apiKey: config.anthropicApiKey || 'placeholder-key',
});

export const classifyIntent = async (commentText: string): Promise<string> => {
  if (!config.anthropicApiKey) {
    console.log('[Classifier] Missing Anthropic key. Using basic keyword classification.');
    const lower = commentText.toLowerCase();
    if (lower.includes('price') || lower.includes('how much') || lower.includes('cost')) return 'Pricing Inquiry';
    if (lower.includes('buy') || lower.includes('order') || lower.includes('purchase')) return 'Purchase Intent';
    if (lower.includes('support') || lower.includes('help')) return 'Customer Support';
    return 'General Interest';
  }

  try {
    const prompt = `Classify the intent of the following comment on a luxury brand's Facebook post.
    Comment: "${commentText}"
    
    Choose ONE of the following intents:
    - Pricing Inquiry
    - Purchase Intent
    - Customer Support
    - General Interest
    - Complaint
    - Appreciation
    
    Respond ONLY with the name of the intent.`;

    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 20,
      temperature: 0.1,
      messages: [
        { role: "user", content: prompt }
      ]
    });

    if (response.content[0].type === 'text') {
      return response.content[0].text.trim();
    }
    return 'General Interest';
  } catch (error) {
    console.error('[Classifier] Error classifying comment:', error);
    return 'General Interest';
  }
};
