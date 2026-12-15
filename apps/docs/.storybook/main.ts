import type { StorybookConfig } from '@storybook/react-vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  // Stories live next to their components so docs and code change together.
  stories: ['../src/**/*.mdx', '../../../packages/ui/src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-themes'],
  framework: '@storybook/react-vite',
  viteFinal(config) {
    return mergeConfig(config, {
      plugins: [vanillaExtractPlugin()],
      // GitHub Pages serves the site from /ui/.
      base: process.env.STORYBOOK_BASE ?? config.base,
    });
  },
};

export default config;
