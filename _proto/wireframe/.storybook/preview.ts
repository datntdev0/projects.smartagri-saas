import type { Preview } from '@storybook/html-vite';
// Every rule in this stylesheet is scoped to .wf-theme / .proto: Storybook's own UI and docs keep their default look.
import '../src/styles/index.css';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    options: {
      storySort: { order: ['JOURNEYS', 'COMPONENTS'] },
    },
  },
  // Wireframe theme switch in the toolbar. It only changes the --wf-* tokens inside .wf-theme.
  globalTypes: {
    wfTheme: {
      description: 'Wireframe theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'lofi', title: 'Lo-fi (grayscale)' },
          { value: 'blue', title: 'White / blue' },
        ],
        dynamicTitle: true,
      },
    },
  },
  // Project default: change to 'blue' for the white / blue look.
  initialGlobals: { wfTheme: 'lofi' },
  decorators: [
    (story, context) => {
      document.documentElement.dataset.wfTheme = String(context.globals.wfTheme ?? 'lofi');
      return story();
    },
  ],
};

export default preview;
