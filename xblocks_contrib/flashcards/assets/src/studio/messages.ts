import { defineMessages } from 'react-intl';

const messages = defineMessages({
  editingPrefix: {
    id: 'FlashcardsEditor.editingPrefix',
    defaultMessage: 'Editing: {title}',
    description: 'Studio modal header prefix showing the block title.',
  },
  untitledBlock: {
    id: 'FlashcardsEditor.untitledBlock',
    defaultMessage: '<Untitled>',
    description: 'Fallback display name when the block title is empty.',
  },
  editDisplayName: {
    id: 'FlashcardsEditor.editDisplayName',
    defaultMessage: 'Edit display name',
    description: 'Accessible label for the button to edit the display name.',
  },
  displayNameLabel: {
    id: 'FlashcardsEditor.displayNameLabel',
    defaultMessage: 'Display name',
    description: 'Accessible label for the display name input.',
  },
  saveButton: {
    id: 'FlashcardsEditor.saveButton',
    defaultMessage: 'Save',
    description: 'Label for the Studio editor Save button.',
  },
  cancelButton: {
    id: 'FlashcardsEditor.cancelButton',
    defaultMessage: 'Cancel',
    description: 'Label for the Studio editor Cancel button.',
  },
  saveError: {
    id: 'FlashcardsEditor.saveError',
    defaultMessage: 'Failed to save the flashcards block.',
    description: 'Error message shown when saving the flashcards block fails.',
  },
  courseFileHint: {
    id: 'FlashcardsEditor.courseFileHint',
    defaultMessage: 'Images are automatically added to course assets (Files).',
    description: 'Hint for file upload when in a course.',
  },
  libraryFileHint: {
    id: 'FlashcardsEditor.libraryFileHint',
    defaultMessage: 'Images are automatically added to library assets.',
    description: 'Hint for file upload when in a library.',
  },
  descriptionHeaderFlashcard: {
    id: 'FlashcardsEditor.DescriptionHeaderFlashcard',
    defaultMessage: 'Flashcards',
    description:
      'Header for the area where flashcards are added in the editor.',
  },
  startTypingHere: {
    id: 'FlashcardsEditor.startTypingHere',
    defaultMessage: 'Start typing here...',
    description:
      'Placeholder text for entering text for the front or back of the flashcards editor.',
  },
  shuffleSettingsDescription: {
    id: 'FlashcardsEditor.shuffleSettingsDescription',
    defaultMessage:
      'Shuffle the order of cards shown to learners when reviewing.',
    description: 'Shuffle Settings Description',
  },
  textFieldLabel: {
    id: 'FlashcardsEditor.textFieldLabel',
    defaultMessage: 'Text',
    description: 'Label for the text input field of cards (front or back)',
  },
  frontOfCardLabel: {
    id: 'FlashcardsEditor.frontOfCardLabel',
    defaultMessage: 'Front of card',
    description: 'Label for front input form',
  },
  backOfCardLabel: {
    id: 'FlashcardsEditor.backOfCardLabel',
    defaultMessage: 'Back of card',
    description: 'Label for back input form',
  },
  settingsTitle: {
    id: 'FlashcardsEditor.settingsTitle',
    defaultMessage: 'Settings',
    description: 'Title for the settings sidebar in the flashcards editor.',
  },
  noTextLabel: {
    id: 'FlashcardsEditor.noTextLabel',
    defaultMessage: 'No text',
    description: 'Label shown when a card has no text content.',
  },
  noImageLabel: {
    id: 'FlashcardsEditor.noImageLabel',
    defaultMessage: 'No image',
    description: 'Label shown when a card has no image content.',
  },
  cardActionsLabel: {
    id: 'FlashcardsEditor.cardActionsLabel',
    defaultMessage: 'Card actions',
    description:
      'Accessible label for the menu button on each card that offers move up, move down and delete.',
  },
  moveUpLabel: {
    id: 'FlashcardsEditor.moveUpLabel',
    defaultMessage: 'Move up',
    description: 'Label for move up dropdown item.',
  },
  moveDownLabel: {
    id: 'FlashcardsEditor.moveDownLabel',
    defaultMessage: 'Move down',
    description: 'Label for move down dropdown item.',
  },
  deleteLabel: {
    id: 'FlashcardsEditor.deleteLabel',
    defaultMessage: 'Delete',
    description: 'Label for delete dropdown item.',
  },
  addLabel: {
    id: 'FlashcardsEditor.addLabel',
    defaultMessage: 'Add',
    description: 'Label for add button.',
  },
  shuffleLabel: {
    id: 'FlashcardsEditor.shuffleLabel',
    defaultMessage: 'Shuffle',
    description: 'Label for shuffle setting.',
  },
  altTextLabel: {
    id: 'FlashcardsEditor.altTextLabel',
    defaultMessage: 'Alt text',
    description: 'Label for the image alt-text field.',
  },
  altTextPlaceholder: {
    id: 'FlashcardsEditor.altTextPlaceholder',
    defaultMessage:
      'Describe the image for someone who can’t see it. Leave blank if the image is purely decorative.',
    description: 'Placeholder for the image alt-text field.',
  },
  imageFieldLabel: {
    id: 'FlashcardsEditor.imageFieldLabel',
    defaultMessage: 'Image',
    description:
      'Header label for the file picker widget to upload an image to a card side.',
  },
  removeImageLabel: {
    id: 'FlashcardsEditor.removeImageLabel',
    defaultMessage: 'Remove image',
    description:
      'Label for the button that removes the image from a card side.',
  },
  expandCardLabel: {
    id: 'FlashcardsEditor.expandCardLabel',
    defaultMessage: 'Expand card',
    description:
      'Accessible label for the button that expands a collapsed card.',
  },
  collapseCardLabel: {
    id: 'FlashcardsEditor.collapseCardLabel',
    defaultMessage: 'Collapse card',
    description:
      'Accessible label for the button that collapses an expanded card.',
  },
});

export default messages;
