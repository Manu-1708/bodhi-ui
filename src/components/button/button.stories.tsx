import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline', 'outline_sec', 'secondary', 'destructive', 'ghost', 'link'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'xs', 'lg', 'icon'],
    },
  },
  args: {
    children: 'Button',
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Outline: Story = {
  args: { variant: 'outline' },
}

export const Disabled: Story = {
  args: { disabled: true },
}

/** Any native <button> prop passes straight through — className, onClick, data-*, etc. */
export const Custom: Story = {
  args: {
    className: 'rounded-full',
    onClick: () => alert('clicked'),
    'data-testid': 'custom-button',
  },
}
