import type { Meta, StoryObj } from '@storybook/react-vite';
import { TableCell } from './TableCell';

const meta = {
  title: 'Portfolio Components/TableCell',
  component: TableCell,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <table>
        <tbody>
          <tr>
            <Story />
          </tr>
        </tbody>
      </table>
    ),
  ],
  argTypes: {
    children: { control: 'text' },
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof TableCell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Product Name',
    backgroundColor: '#ffffff',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled Cell',
    backgroundColor: '#ffffff',
    disabled: true,
  },
};
