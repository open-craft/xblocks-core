import messages from './messages.ts';
import draggableListMessages from './studio/components/DraggableList/messages.ts';
import uploadWidgetMessages from './studio/components/UploadWidget/messages.ts';
import studioMessages from './studio/messages.ts';

export const allMessages = [
  ...Object.values(messages),
  ...Object.values(studioMessages),
  ...Object.values(uploadWidgetMessages),
  ...Object.values(draggableListMessages),
];
