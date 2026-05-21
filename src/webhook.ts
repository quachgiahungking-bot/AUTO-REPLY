import { Request, Response } from 'express';
import { config } from './config';
import { classifyIntent } from './classifier';
import { generateReply } from './reply';
import { saveLead } from './leads';

// Verify Webhook (GET)
export const verifyWebhook = (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === config.fbVerifyToken) {
      console.log('WEBHOOK_VERIFIED');
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  } else {
    res.sendStatus(400);
  }
};

// Handle Incoming Webhook (POST)
export const handleWebhook = async (req: Request, res: Response) => {
  const body = req.body;

  if (body.object === 'page') {
    res.status(200).send('EVENT_RECEIVED'); // Return 200 fast to acknowledge

    try {
      for (const entry of body.entry) {
        // Facebook changes webhook payload structures depending on the specific event.
        // Usually comments on a post come in under `changes` array with field `feed` or `comments`.
        if (entry.changes) {
          for (const change of entry.changes) {
            if (change.field === 'feed' || change.field === 'comments') {
              const value = change.value;
              
              // Only process actual comments (verb=add, item=comment)
              if (value.item === 'comment' && value.verb === 'add') {
                const commentId = value.comment_id;
                const postId = value.post_id;
                const message = value.message;
                const senderId = value.from.id;
                const senderName = value.from.name;

                // 1. Analyze Intent
                const intent = await classifyIntent(message);
                console.log(`[Webhook] Classified intent: ${intent} for comment: "${message}"`);

                // 2. Generate Reply
                const replyText = await generateReply(message, intent);
                console.log(`[Webhook] AI Reply generated: ${replyText}`);

                // 3. Save Lead
                if (intent === 'Purchase Intent' || intent === 'Pricing Inquiry') {
                  await saveLead({
                    facebook_user_id: senderId,
                    name: senderName,
                    comment_text: message,
                    intent: intent,
                    post_id: postId,
                    status: 'new'
                  });
                  console.log(`[Webhook] High-value lead saved for sender ${senderName}`);
                }

                // 4. Send Reply back to Facebook graph API
                await sendCommentReply(commentId, replyText);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('[Webhook] Error processing incoming webhook:', error);
    }
  } else {
    res.sendStatus(404);
  }
};

// Helper to send reply back to Facebook Graphic API
const sendCommentReply = async (commentId: string, message: string) => {
  if (!config.fbPageAccessToken) {
    console.log('[Facebook] Missing Page Access Token. Simulated reply to comment', commentId, 'with message:', message);
    return;
  }

  try {
    const url = `https://graph.facebook.com/v19.0/${commentId}/comments?access_token=${config.fbPageAccessToken}`;
    
    // Using fetch
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error('[Facebook] Error sending reply:', data);
    } else {
      console.log('[Facebook] Reply sent successfully:', data.id);
    }
  } catch (err) {
    console.error('[Facebook] Exception sending reply:', err);
  }
};
