import type { Meta, StoryObj } from '@storybook/react-vite';
import { TableHeader } from './TableHeader';

const meta = {
  title: 'Portfolio Components/TableHeader',
  component: TableHeader,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <table>
        <Story />
      </table>
    ),
  ],
  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof TableHeader>;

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
