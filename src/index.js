import dotenv from 'dotenv';
import { App } from '@octokit/app';
import express from 'express';
import logger from './utils/logger.js';
import pullRequestHandler from './handlers/pullRequest.js';
import issueHandler from './handlers/issue.js';
import discussionHandler from './handlers/discussion.js';

dotenv.config();

const app = new App({
  appId: process.env.GITHUB_APP_ID,
  privateKey: process.env.GITHUB_PRIVATE_KEY,
  webhooks: {
    secret: process.env.GITHUB_WEBHOOK_SECRET,
  },
});

const server = express();
const port = process.env.PORT || 3000;

// Webhook handler
server.post('/webhook', express.json(), async (req, res) => {
  try {
    await app.webhooks.verifyAndReceive({
      id: req.headers['x-github-delivery'],
      name: req.headers['x-github-event'],
      payload: req.body,
    });
    res.status(200).send('Webhook received');
  } catch (err) {
    logger.error('Webhook verification failed:', err);
    res.status(400).send('Bad request');
  }
});

// Register event handlers
app.on('pull_request', pullRequestHandler);
app.on('issues', issueHandler);
app.on('discussion', discussionHandler);

// Health check endpoint
server.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Bot is running' });
});

// Start server
server.listen(port, () => {
  logger.info(`Bot server listening on port ${port}`);
});

export default app;
