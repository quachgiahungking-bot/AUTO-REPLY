import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';

import { config } from './config';
import { verifyWebhook, handleWebhook } from './webhook';

async function startServer() {
  const app = express();
  
  app.use(cors());
  app.use(bodyParser.json());
  
  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Auto Reply System Operational' });
  });

  // Facebook Webhook endpoints
  // Note: GET is used by FB to verify token
  app.get('/api/webhook', verifyWebhook);
  // POST is used by FB to deliver events
  app.post('/api/webhook', handleWebhook);

  // Simulated webhooks for testing dashboard
  app.post('/api/test-webhook', async (req, res) => {
    try {
      // Fake event structure for testing
      req.body = {
        object: 'page',
        entry: [{
          id: 'test_page_id',
          time: Date.now(),
          changes: [{
            field: 'feed',
            value: {
              item: 'comment',
              verb: 'add',
              comment_id: 'test_comment_' + Date.now(),
              post_id: 'test_post_' + Date.now(),
              message: req.body.message || 'How much does this cost?',
              from: {
                id: 'test_user_' + Date.now(),
                name: req.body.userName || 'Test User'
              }
            }
          }]
        }]
      };
      
      // Call handler
      await handleWebhook(req, res);
      // handleWebhook sends a 200 response
    } catch (e) {
      if (!res.headersSent) res.status(500).json({error: 'Test failed'});
    }
  });

  // Vite Integration for the UI Dashboard
  if (config.nodeEnv !== 'production') {
    console.log('Starting Vite development server...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('Serving production static files...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Fallback for SPA routing in React
    app.use('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(config.port, '0.0.0.0', () => {
    console.log(`Server running smoothly on port ${config.port}`);
    console.log(`Webhook URL: http://localhost:${config.port}/api/webhook`);
  });
}

startServer().catch(console.error);
