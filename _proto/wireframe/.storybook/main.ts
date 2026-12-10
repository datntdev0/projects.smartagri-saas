import type { StorybookConfig } from '@storybook/html-vite';

const config: StorybookConfig = {
  stories: ['../journeys/**/*.story.ts', '../src/**/*.story.ts'],
  addons: [],
  framework: { name: '@storybook/html-vite', options: {} },
  core: { disableTelemetry: true },
};

export default config;
