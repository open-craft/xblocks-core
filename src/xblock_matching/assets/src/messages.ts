import { defineMessages } from 'react-intl';

const messages = defineMessages({
  displayName: {
    id: 'matching.display_name',
    defaultMessage: 'Matching',
    description: 'Title shown at the top.',
  },
  regionLabel: {
    id: 'matching.region.label',
    defaultMessage: 'Matching game',
    description: 'Accessible label for the matching block landmark.',
  },
  startMsg: {
    id: 'matching.startpage.message',
    defaultMessage: 'Match each term with the correct definition',
    description:
      'Initial message displayed to the user above the Start button.',
  },
  startBtnLabel: {
    id: 'matching.startpage.button.label',
    defaultMessage: 'Start',
    description: 'Label of the "Start" button.',
  },
  bottomTooltip: {
    id: 'matching.bottom.tooltip.message',
    defaultMessage: 'Match each term with the correct definition.',
    description:
      'Tooltip message shown when user hovers over the question mark icon at the bottom right corner.',
  },
  helpLabel: {
    id: 'matching.help.label',
    defaultMessage: 'Help',
    description: 'Accessible label for the help icon.',
  },
  gameLoaded: {
    id: 'matching.announcement.loaded',
    defaultMessage: 'Matching game. Press Start to begin.',
    description: 'Announced to screen readers when the block loads.',
  },
  correctMatch: {
    id: 'matching.announcement.correct',
    defaultMessage: 'Correct match!',
    description: 'Announced to screen readers when a pair is matched.',
  },
  incorrectMatch: {
    id: 'matching.announcement.incorrect',
    defaultMessage: 'Incorrect match. Try again.',
    description: 'Announced to screen readers when an attempted match fails.',
  },
  pageAnnouncement: {
    id: 'matching.announcement.page',
    defaultMessage: 'Page {current} of {total}',
    description:
      'Announced to screen readers and used for progress indicator when advancing pages.',
  },
  gameCompleted: {
    id: 'matching.announcement.completed',
    defaultMessage: 'Congratulations! You matched all items.',
    description: 'Announced to screen readers when all pairs are matched.',
  },
  timerLabel: {
    id: 'matching.timer.label',
    defaultMessage: 'Elapsed time',
    description: 'Accessible label for the game timer.',
  },
  termsColumnLabel: {
    id: 'matching.column.terms',
    defaultMessage: 'Terms',
    description: 'Accessible label for the left column of terms.',
  },
  definitionsColumnLabel: {
    id: 'matching.column.definitions',
    defaultMessage: 'Definitions',
    description: 'Accessible label for the right column of definitions.',
  },
  resultsRegionLabel: {
    id: 'matching.results.region.label',
    defaultMessage: 'Game results',
    description: 'Accessible label for the game completion results section.',
  },
  congratulations: {
    id: 'matching.results.title',
    defaultMessage: 'Congratulations!',
    description: 'Heading shown when the user completes the matching game.',
  },
  newPersonalBest: {
    id: 'matching.results.new_best',
    defaultMessage: 'A new personal best!',
    description: 'Subtitle shown when the user achieves a new personal best.',
  },
  previousBest: {
    id: 'matching.results.previous_best',
    defaultMessage: 'Previous best: {time}',
    description: 'Shows the user previous best time below a new record.',
  },
  completedIn: {
    id: 'matching.results.completed_in',
    defaultMessage: 'You completed the matching game in {time}',
    description:
      'Message showing completion time when it did not beat the personal best.',
  },
  keepUpGoodWork: {
    id: 'matching.results.keep_up',
    defaultMessage: 'Keep up the good work!',
    description: 'Encouraging closing line on the completion screen.',
  },
  yourPersonalBest: {
    id: 'matching.results.personal_best',
    defaultMessage: 'Your personal best',
    description: 'Label preceding the user personal best time.',
  },
  matchedAllItems: {
    id: 'matching.results.matched_all',
    defaultMessage: 'You successfully matched all items.',
    description: 'Completion message shown when the timer is disabled.',
  },
  playAgain: {
    id: 'matching.results.play_again',
    defaultMessage: 'Play again',
    description: 'Label of the button to restart the matching game.',
  },
});

export default messages;
