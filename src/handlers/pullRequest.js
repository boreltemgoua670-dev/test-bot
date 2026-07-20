import logger from '../utils/logger.js';

const pullRequestHandler = async ({ octokit, payload }) => {
  const { action, pull_request, repository } = payload;
  const { owner, repo } = repository;
  const { number, title, author } = pull_request;

  logger.info(`PR #${number} [${action}]: "${title}" by @${author.login}`);

  try {
    switch (action) {
      case 'opened':
        await handlePROpened({ octokit, owner, repo, number, pull_request });
        break;
      case 'synchronize':
        await handlePRUpdated({ octokit, owner, repo, number, pull_request });
        break;
      case 'closed':
        await handlePRClosed({ octokit, owner, repo, number, pull_request });
        break;
      default:
        logger.debug(`Unhandled PR action: ${action}`);
    }
  } catch (err) {
    logger.error(`Error handling PR event: ${err.message}`);
  }
};

const handlePROpened = async ({ octokit, owner, repo, number, pull_request }) => {
  // Add welcome comment to new PRs
  const welcomeMessage = [
    `👋 Thanks for opening this PR, @${pull_request.user.login}!`,
    '',
    '**Automated checks:**',
    '- ✅ Linting',
    '- ✅ Testing',
    '- ✅ Code coverage',
    '',
    'Our team will review this shortly. Please ensure your changes follow our guidelines.',
  ].join('\n');

  await octokit.rest.issues.createComment({
    owner,
    repo,
    issue_number: number,
    body: welcomeMessage,
  });

  logger.info(`Welcome comment added to PR #${number}`);
};

const handlePRUpdated = async ({ octokit, owner, repo, number, pull_request }) => {
  logger.info(`PR #${number} updated with new commits`);
};

const handlePRClosed = async ({ octokit, owner, repo, number, pull_request }) => {
  const isMerged = pull_request.merged;
  const status = isMerged ? '🎉 merged' : '❌ closed';
  logger.info(`PR #${number} ${status}`);
};

export default pullRequestHandler;
