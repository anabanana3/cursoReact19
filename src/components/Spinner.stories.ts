// Fichero Spinner.stories.js

import type { Meta, StoryObj } from '@storybook/react-vite';
import {Spinner} from './Spinner';

const spinnerMeta = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Spinner>;

export default spinnerMeta;
type Story = StoryObj<typeof spinnerMeta>
export const Small: Story = {
  args: {
    size: "small"
  },
};

export const Medium: Story = {
  args: {
    size: "medium"
  },
};

export const Large: Story = {
  args: {
    size: "large"
  },
};
