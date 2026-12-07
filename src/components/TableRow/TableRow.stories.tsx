import type { Meta, StoryObj } from '@storybook/react-vite';
import { TableRow } from './TableRow';

const meta = {
  title: 'Portfolio Components/TableRow',
  component: TableRow,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <table>
        <tbody>
          <Story />
        </tbody>
      </table>
    ),
  ],
  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof TableRow>;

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
