import type { Meta, StoryObj } from '@storybook/react-vite'

import { Logo } from './logo'

const meta = {
  title: 'Components/Logo',
  component: Logo,
  tags: ['autodocs'],
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { className: 'size-12' },
}

/** Any native <svg> prop passes straight through — size and color via className, or style directly. */
export const Custom: Story = {
  args: { className: 'size-12', style: { color: '#4f46e5' } },
}
