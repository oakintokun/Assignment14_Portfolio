import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeroImage } from './HeroImage';

const meta = {
  title: 'Portfolio Components/HeroImage',
  component: HeroImage,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof HeroImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { backgroundColor: '#e0f2fe', disabled: false },
};

export const Disabled: Story = {
  args: { backgroundColor: '#e0f2fe', disabled: true },
};
