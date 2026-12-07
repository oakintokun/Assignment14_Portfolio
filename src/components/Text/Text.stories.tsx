import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';

const meta = {
  title: 'Portfolio Components/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text' },
    backgroundColor: { control: 'color' },
    color: { control: 'color' },
    fontSize: { control: 'text' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: 'Welcome to My Portfolio!',
    backgroundColor: '#e0f2fe',
    color: '#111827',
    fontSize: '16px',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    text: 'Disabled text',
    backgroundColor: '#e0f2fe',
    color: '#111827',
    fontSize: '16px',
    disabled: true,
  },
};
