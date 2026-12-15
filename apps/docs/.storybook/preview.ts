import type { Preview } from '@storybook/react-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import './preview.css';

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    layout: 'centered',
    controls: { expanded: true },
    a11y: {
      // Fail the story in the test runner on any axe violation, not just warn.
      test: 'error',
    },
  },
  tags: ['autodocs'],
};

export default preview;
