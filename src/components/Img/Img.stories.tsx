import type { Meta, StoryObj } from '@storybook/react-vite';
import { Img } from './Img';

const meta = {
  title: 'Portfolio Components/Img',
  component: Img,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Img>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { backgroundColor: '#e0f2fe', disabled: false },
};

export const Disabled: Story = {
  args: { backgroundColor: '#e0f2fe', disabled: true },
};
