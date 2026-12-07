import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table } from './Table';

const meta = {
  title: 'Portfolio Components/Table',
  component: Table,
  tags: ['autodocs'],

  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    backgroundColor: '#e0f2fe',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    backgroundColor: '#e0f2fe',
    disabled: true,
  },
};
