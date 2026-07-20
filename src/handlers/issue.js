import logger from '../utils/logger.js';

const issueHandler = async ({ octokit, payload }) => {
  const { action, issue, repository } = payload;
  const { owner, repo } = repository;
  const { number, title, author } = issue;

  logger.info(`Issue #${number} [${action}]: "${title}" by @${author.login}`);

  try {
    switch (action) {
      case 'opened':
        await handleIssueOpened({ octokit, owner, repo, number, issue });
        break;
      case 'labeled':
        await handleIssueLabeled({ octokit, owner, repo, number, issue });
        break;
      case 'closed':
        await handleIssueClosed({ octokit, owner, repo, number, issue });
        break;
      default:
        logger.debug(`Unhandled issue action: ${action}`);
    }
  } catch (err) {
    logger.error(`Error handling issue event: ${err.message}`);
  }
};

const handleIssueOpened = async ({ octokit, owner, repo, number, issue }) => {
  const acknowledgement = [
    `👋 Thanks for reporting this issue, @${issue.user.login}!`,
    '',
    'We\'ve received your report and will investigate shortly.',
    'Please provide additional context if needed.',
  ].join('\n');

  await octokit.rest.issues.createComment({
    owner,
    repo,
    issue_number: number,
    body: acknowledgement,
  });

  logger.info(`Acknowledgement comment added to issue #${number}`);
};

const handleIssueLabeled = async ({ octokit, owner, repo, number, issue }) => {
  const labels = issue.labels.map((l) => l.name);
  logger.info(`Issue #${number} labeled with: ${labels.join(', ')}`);
};

const handleIssueClosed = async ({ octokit, owner, repo, number, issue }) => {
  logger.info(`Issue #${number} closed`);
};

export default issueHandler;
