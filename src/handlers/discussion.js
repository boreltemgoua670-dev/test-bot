import logger from '../utils/logger.js';

const discussionHandler = async ({ octokit, payload }) => {
  const { action, discussion, repository } = payload;
  const { owner, repo } = repository;

  logger.info(`Discussion [${action}]: "${discussion.title}"`);

  try {
    switch (action) {
      case 'created':
        await handleDiscussionCreated({ octokit, owner, repo, discussion });
        break;
      case 'answered':
        await handleDiscussionAnswered({ octokit, owner, repo, discussion });
        break;
      default:
        logger.debug(`Unhandled discussion action: ${action}`);
    }
  } catch (err) {
    logger.error(`Error handling discussion event: ${err.message}`);
  }
};

const handleDiscussionCreated = async ({ octokit, owner, repo, discussion }) => {
  const welcome = [
    `👋 Thanks for starting this discussion, @${discussion.user.login}!`,
    '',
    'Feel free to engage with the community. Our team might jump in with insights.',
  ].join('\n');

  logger.info(`New discussion created: "${discussion.title}"`);
};

const handleDiscussionAnswered = async ({ octokit, owner, repo, discussion }) => {
  logger.info(`Discussion "${discussion.title}" has been answered`);
};

export default discussionHandler;
