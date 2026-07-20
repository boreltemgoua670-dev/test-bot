/**
 * Validates GitHub webhook payload signature
 */
export const validateWebhookSignature = (signature, secret, payload) => {
  if (!signature || !secret) {
    return false;
  }

  const crypto = require('crypto');
  const hash = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex');

  const expectedSignature = `sha256=${hash}`;
  return crypto.timingSafeEqual(signature, expectedSignature);
};

/**
 * Validates if a GitHub user is a bot
 */
export const isBot = (user) => {
  if (!user || !user.login) {
    return false;
  }
  return user.type === 'Bot';
};

/**
 * Validates if pull request has required fields
 */
export const isValidPullRequest = (pr) => {
  return (
    pr
    && pr.number
    && pr.title
    && pr.user
    && pr.user.login
  );
};

/**
 * Validates if issue has required fields
 */
export const isValidIssue = (issue) => {
  return (
    issue
    && issue.number
    && issue.title
    && issue.user
    && issue.user.login
  );
};

/**
 * Checks if a user has a specific role in a repository
 */
export const hasRole = (user, roles) => {
  if (!user || !user.role) {
    return false;
  }
  return roles.includes(user.role);
};

/**
 * Checks if user is a repository admin or owner
 */
export const isAdminOrOwner = (user) => {
  return hasRole(user, ['ADMIN', 'OWNER']);
};

export default {
  validateWebhookSignature,
  isBot,
  isValidPullRequest,
  isValidIssue,
  hasRole,
  isAdminOrOwner,
};
